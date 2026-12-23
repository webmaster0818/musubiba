import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 真剣交際の定義、真剣交際に進むまでのデート回数・日数の目安、真剣交際に入った後のルールを、
// 連盟・結婚相談所・自治体の結婚支援センターの公式ページで 2026-12-16 に当サイトが直接取得して確認したもの（推測で埋めていない）。
// e-Stat の統計表は使っていない（statInfId なし）。原本は /tmp/kw1216n4-mu/shinken-kousai/raw/ に保存。
//
// ■ 目安の表（guideRows の9件。うちデート回数の記載があるのは6件＝IBJ・サンマリエ・ムスベル・リングベル・東京フォリパートナー・パートナーエージェント。行を変えたら title・本文の数も直す）
// ・IBJ 婚活の流れ https://www.ibjapan.com/ibj/flow/ 〈仮交際（プレ交際）〉1ヶ月～1ヶ月半、〈真剣交際〉仮交際終了から1ヶ月半～2ヶ月
//   コラム https://www.ibjapan.com/marriage/p_7720/ （告白は3回目のデートが目安とされることが多い・回数だけで一律に判断しない・活動の停止・終了は相談所を通す）
//   コラム https://www.ibjapan.com/marriage/p_8938/ （4回目から5回目で見極め・週1回・2週間に1回だと3ヶ月で6回程度）
// ・サンマリエ https://www.sunmarie.co.jp/blog/konkatsu-blog-190627-1/ （最終更新 2025/7/4。平均的なデートの回数は3回～4回・仮交際1～2か月）
//   https://www.sunmarie.co.jp/blog/konkatsu-blog-190428-1/ （最終更新 2025/11/12。伝え方・終了の伝え方・ルール）
// ・ムスベル https://www.musbell.co.jp/blog/until-dating/ （2023.11.30。3〜4回程度・交際60日以内・成婚退会まで1〜2ヶ月程度・実際はトータルで4〜6か月ほどが多い）
//   よくあるご質問 https://www.musbell.co.jp/faq/ （交際から成婚までを3ヶ月と規定）
// ・リングベル https://ringbell-marriage.com/column/konkatsu_column/51 （多くの方は5回目までに決断・仮交際1ヶ月〜2ヶ月、最長でも3ヶ月以内）
//   https://ringbell-marriage.com/column/konkatsu_guide/8 （2026/2/19。真剣交際2〜3ヶ月）、https://ringbell-marriage.com/faq 〈「交際（仮交際）」と「真剣交際」の違いは何ですか？〉
// ・東京フォリパートナー https://folli.jp/konkatsu-dictionary/22224/ （Q12 仮交際3〜4回目・仮交際開始から約1〜1.5ヶ月後に移行・真剣交際開始から1.5〜2ヶ月後にプロポーズ）
//   https://folli.jp/konkatsu-dictionary/23170/ （Q2 6〜10回の体験）、https://folli.jp/faq/ （仮交際3か月間・真剣交際3か月間が目安、重複交際期間2か月間）
// ・パートナーエージェント https://www.p-a.jp/word/2018-08-19.html （仮交際期間に3回のデートとする相談所が多い傾向／週1回なら全部で8回くらい・2カ月後くらい）
//   https://www.p-a.jp/word/2022-11-02.html （仮交際1〜3カ月・多くの相談所は真剣交際3カ月以内・申し出と了承・終了は結婚相談所へ）
// ・ベルロード縁結びサポート「仮交際と真剣交際について」BELL_KARI_URL（基本2か月程で判断・成婚者の平均は仮交際2か月＋真剣交際2か月・合計上限6か月）
// ・さっぽろ結婚支援センター よくある質問 https://www.kekkon-center.city.sapporo.jp/faq （お友だち交際最大90日・回答7日以内・氏名とメールアドレス開示・約2か月ごとの確認・中止は事前にお相手に伝える）
//   トップ https://www.kekkon-center.city.sapporo.jp/ （2026年11月30日時点の累計：お見合い成立4,066組・お友だち交際成立1,375組・真剣交際成立159組・成婚62組）
// ・長崎県「あいたか」よくある質問 https://konkatu-nagasaki.net/faq （お友だち交際30日間・回答期限4日間・本名と連絡先の開示。JavaScript描画のため chrome-headless-shell --dump-dom で取得）
//
// ■ ルールの表（ruleRows の10件。民間・連盟6件、自治体の結婚支援センター4件）
// ・上記のほか、IBJ プロポーズのPOINT https://www.ibjapan.com/success/propose/ 〈真剣交際に進みたいと思ったら〉、IBJ よくある質問 https://www.ibjapan.com/faq/
// ・NNR 手引き（女性用）https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf 〈真剣交際〉〈交際のお断りについて〉〈交際期間について〉（男性用も同じ構成であることを確認）
// ・エン婚活エージェント よくあるご質問 https://en-konkatsu.com/faq/ Q51 と「成婚」「婚約成立」の定義
// ・ふくい婚活サポートセンター マッチングシステム利用規約（PDF）12 真剣交際
// ・OITAえんむす部 出会いサポートセンター 利用規約 https://oita-enmusubu.com/terms/ （令和6年8月16日改訂）〈真剣交際〉
//
// ■ 交際日数（IBJ）
// ・中央値 男女とも約4ヶ月（124〜125日、初婚に限定）：https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/ （2025年の成婚者データ）
// ・「真剣交際の目安となる60日」：https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1178/ （本レポートのデータ概要と前提条件）
// ・最多区分 90~119日（男性2,378人・女性2,351人、2025年実績）：https://www.ibjapan.com/ibj/data/
// ・「交際」＝仮交際＋真剣交際：https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/
//
// ■ 当サイトによる計算
// ・週1回ペースの回数：30日÷7＝4.3回、45日÷7＝6.4回、60日÷7＝8.6回（小数第1位まで表示。1か月＝30日で計算）
// ・交際日数の中央値から60日を差し引いた日数：124−60＝64日、125−60＝65日（中央値と目安の差であり、公表値ではない）
// ・札幌：真剣交際成立÷お友だち交際成立＝159÷1,375＝11.6%、成婚÷真剣交際成立＝62÷159＝39.0%
//
// ■ 確認できなかったこと・使わなかったもの
// ・真剣交際に進むまでの「デート回数」の統計（IBJ の成婚白書 2023年度版 PDF・結婚みらい研究所の記事286・511・1178、数字でIBJチェック！に項目なし）
// ・ツヴァイの公式サイトは 403 で取得できず掲載していない。高知県の結婚支援センターも 403 のため掲載していない。
// ・リングベルのコラムにある「IBJデータによると真剣交際まで進んでも2〜3割が破局」は、IBJ の公式ページで元データを確認できず数値として採用していない。
// ・naco-do の利用規約（2026年10月22日改定）は真剣交際の定義・期間の記載を確認できず、表に入れていない。

const CHECKED = "2026年12月16日";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_SHINKEN_URL = "https://www.ibjapan.com/marriage/p_7720/";
const IBJ_KARI_URL = "https://www.ibjapan.com/marriage/p_8938/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_PROPOSE_URL = "https://www.ibjapan.com/success/propose/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const LAB_286 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/";
const LAB_511 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/";
const LAB_1178 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1178/";
const NNR_F_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const SUN_KAISU_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-190627-1/";
const SUN_SHINKEN_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-190428-1/";
const MUSBELL_BLOG_URL = "https://www.musbell.co.jp/blog/until-dating/";
const MUSBELL_FAQ_URL = "https://www.musbell.co.jp/faq/";
const RINGBELL_KARI_URL = "https://ringbell-marriage.com/column/konkatsu_column/51";
const RINGBELL_SHINKEN_URL = "https://ringbell-marriage.com/column/konkatsu_guide/8";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const FOLLI_HINDO_URL = "https://folli.jp/konkatsu-dictionary/22224/";
const FOLLI_KAISU_URL = "https://folli.jp/konkatsu-dictionary/23170/";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";
const PA_2018_URL = "https://www.p-a.jp/word/2018-08-19.html";
const PA_2022_URL = "https://www.p-a.jp/word/2022-11-02.html";
const BELL_KARI_URL =
  "https://online.bell-road.com/%e4%bb%ae%e4%ba%a4%e9%9a%9b%e3%81%a8%e7%9c%9f%e5%89%a3%e4%ba%a4%e9%9a%9b%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const ONET_COLUMN_URL = "https://onet.co.jp/marriage_column/3847/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const SAPPORO_URL = "https://www.kekkon-center.city.sapporo.jp/";
const SAPPORO_FAQ_URL = "https://www.kekkon-center.city.sapporo.jp/faq";
const NAGASAKI_FAQ_URL = "https://konkatu-nagasaki.net/faq";
const FUKUI_RULE_URL =
  "https://www.fukui-konkatsucafe.jp/files/uploads/%E3%83%9E%E3%83%83%E3%83%81%E3%83%B3%E3%82%B0%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf";
const OITA_TERMS_URL = "https://oita-enmusubu.com/terms/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Doc = { label: string; url: string };

type GuideRow = {
  name: string;
  /** 真剣交際に進むまでのデート回数 */
  count: string;
  /** 真剣交際に進むまでの期間 */
  before: string;
  /** 真剣交際の期間 */
  after: string;
  docs: Doc[];
};

const guideRows: GuideRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    count: "告白は3回目のデートが目安とされることが多い。4回目から5回目は、真剣交際に進むかどうかを見極めるタイミング",
    before: "1ヶ月～1ヶ月半",
    after: "仮交際終了から1ヶ月半～2ヶ月",
    docs: [
      { label: "婚活の流れ", url: IBJ_FLOW_URL },
      { label: "真剣交際のコラム", url: IBJ_SHINKEN_URL },
      { label: "仮交際のコラム", url: IBJ_KARI_URL },
    ],
  },
  {
    name: "サンマリエ",
    count: "平均的な回数は3回～4回",
    before: "1～2か月ほど",
    after: "確認したコラムに記載なし",
    docs: [{ label: "デートの回数のコラム", url: SUN_KAISU_URL }],
  },
  {
    name: "ムスベル",
    count: "3〜4回程度が一般的（あくまで目安）",
    before: "交際60日以内の申し込みを推奨",
    after: "成婚退会まで1〜2ヶ月程度が多い",
    docs: [{ label: "デートの回数のコラム", url: MUSBELL_BLOG_URL }],
  },
  {
    name: "リングベル",
    count: "3回目が意識し始める時期。多くの方は5回目までに決断",
    before: "1ヶ月〜2ヶ月（最長でも3ヶ月以内に判断）",
    after: "2〜3ヶ月（最長3ヶ月）",
    docs: [
      { label: "仮交際のコラム", url: RINGBELL_KARI_URL },
      { label: "真剣交際のコラム", url: RINGBELL_SHINKEN_URL },
    ],
  },
  {
    name: "東京フォリパートナー",
    count: "仮交際3〜4回目。別の記事では「6〜10回の体験」を目安とし、回数より感情の積み重ねを重視",
    before: "約1〜1.5ヶ月（よくある質問では仮交際3か月間が目安）",
    after: "プロポーズまで1.5〜2ヶ月（よくある質問では3か月間が目安）",
    docs: [
      { label: "デート頻度の記事", url: FOLLI_HINDO_URL },
      { label: "会う回数の記事", url: FOLLI_KAISU_URL },
      { label: "よくある質問", url: FOLLI_FAQ_URL },
    ],
  },
  {
    name: "パートナーエージェント",
    count: "週1回のデートなら全部で8回くらい。同じ記事で、仮交際期間に3回とする相談所が多い傾向とも説明",
    before: "1〜3カ月（2018年の記事では2カ月後くらいを目安に検討）",
    after: "多くの結婚相談所では3カ月以内と説明",
    docs: [
      { label: "2018年のコラム", url: PA_2018_URL },
      { label: "2022年のコラム", url: PA_2022_URL },
    ],
  },
  {
    name: "ベルロード縁結びサポート",
    count: "確認したページに記載なし",
    before: "基本2か月程で判断（成婚された方の平均は2か月）",
    after: "成婚に至るまでの平均は2か月（仮交際との合計の上限は6か月）",
    docs: [{ label: "仮交際と真剣交際について", url: BELL_KARI_URL }],
  },
  {
    name: "さっぽろ結婚支援センター（札幌市）",
    count: "よくある質問に記載なし",
    before: "「お友だち交際」は最大90日間",
    after: "よくある質問に期限の記載なし（概ね2か月ごとに進行状況の確認）",
    docs: [{ label: "よくある質問", url: SAPPORO_FAQ_URL }],
  },
  {
    name: "あいたか（長崎県）",
    count: "よくある質問に記載なし",
    before: "「お友だち交際」は30日間",
    after: "よくある質問に記載なし",
    docs: [{ label: "よくある質問", url: NAGASAKI_FAQ_URL }],
  },
];

type RuleRow = {
  name: string;
  /** 真剣交際の申し出・成立の手順 */
  start: string;
  /** ほかのお相手・紹介の扱い */
  others: string;
  /** 真剣交際を終了する手順 */
  end: string;
  docs: Doc[];
};

const ruleRows: RuleRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    start: "カウンセラーに気持ちを共有し、カウンセラーを通じてお相手と温度感をすり合わせたうえで、想いをストレートに伝える",
    others: "ほかの交際、紹介、お相手検索はすべて停止。決まっているお見合いもキャンセルとなり、相談所を通じて伝わる",
    end: "お二人で話をせず、必ず相談所を通す",
    docs: [
      { label: "プロポーズのPOINT", url: IBJ_PROPOSE_URL },
      { label: "真剣交際のコラム", url: IBJ_SHINKEN_URL },
    ],
  },
  {
    name: "NNR（日本仲人連盟）",
    start: "お互いに「結婚したい」と思える相手に出会えたら進む（申し出の手順は手引きに記載なし）",
    others: "一人のお相手と向き合う段階と説明（ほかの交際の停止手続きは記載なし）",
    end: "交際の終了はお相手に直接伝えず、必ず所属の相談室に連絡",
    docs: [{ label: "ご成婚までの手引き（女性用）", url: NNR_F_URL }],
  },
  {
    name: "サンマリエ",
    start: "カウンセラーに報告してから、お相手に自分の思いを伝え、意思を確認する",
    others: "複数交際は禁止。交際中だったほかの方にはお断りを入れてもらう",
    end: "直接伝えず、カウンセラーに理由とともに伝える",
    docs: [{ label: "真剣交際のコラム", url: SUN_SHINKEN_URL }],
  },
  {
    name: "パートナーエージェント",
    start: "真剣交際したい旨を結婚相談所に伝え、お相手が了承すると移行",
    others: "ほかの方との並行交際は不可。真剣交際を解消しない限り新規紹介もなし",
    end: "担当者に連絡し、中止したい理由もあわせて伝える",
    docs: [{ label: "真剣交際のコラム", url: PA_2022_URL }],
  },
  {
    name: "リングベル",
    start: "お互いに「この人が良い」と思えたら進む",
    others: "ほかの方との交際をやめ、新たな紹介も停止",
    end: "話し合っても合わない場合は、カウンセラーに相談して検討",
    docs: [
      { label: "よくある質問", url: RINGBELL_FAQ_URL },
      { label: "仮交際のコラム", url: RINGBELL_KARI_URL },
      { label: "真剣交際のコラム", url: RINGBELL_SHINKEN_URL },
    ],
  },
  {
    name: "エン婚活エージェント",
    start: "双方が1対1で交際したいと思った場合に移行できる",
    others: "1対1の交際（紹介の停止は、よくあるご質問で記載を確認できず）",
    end: "よくあるご質問・会員規約で手順の記載を確認できず",
    docs: [{ label: "よくあるご質問 Q51", url: EN_FAQ_URL }],
  },
  {
    name: "さっぽろ結婚支援センター（札幌市）",
    start: "マイページの「真剣交際希望」ボタンで申し込む。お相手は7日以内に「真剣交際する」「お友だち交際を継続」「お断り」から回答",
    others: "お相手は一人のみ。お相手検索は利用できなくなる",
    end: "事前にお相手に伝えたうえで、マイページの「交際中止」ボタンを押す。一方の申し出で終了",
    docs: [{ label: "よくある質問", url: SAPPORO_FAQ_URL }],
  },
  {
    name: "あいたか（長崎県）",
    start: "お友だち交際の期間中に一方が申し込み、もう一方が承諾すると成立。回答期限は4日間",
    others: "よくある質問で記載を確認できず",
    end: "よくある質問で手順の記載を確認できず",
    docs: [{ label: "よくある質問", url: NAGASAKI_FAQ_URL }],
  },
  {
    name: "ふくい婚活サポートセンター（福井県）",
    start: "双方の会員の希望により、1対1で交際する",
    others: "ほかの紹介者との交際は中止し、新たな紹介も停止",
    end: "利用規約で手順の記載を確認できず",
    docs: [{ label: "マッチングシステム利用規約", url: FUKUI_RULE_URL }],
  },
  {
    name: "OITAえんむす部 出会いサポートセンター（大分県）",
    start: "交際している会員双方が希望する場合に移行でき、センターに連絡する",
    others: "プロフィールは非公開、検索とAI紹介は停止。ほかに交際中の方がいる場合は、自身で中止を伝え、センターにも連絡",
    end: "利用規約で手順の記載を確認できず",
    docs: [{ label: "利用規約", url: OITA_TERMS_URL }],
  },
];

// 週1回のペースで会った場合の回数（1か月＝30日、日数÷7。当サイトによる計算）
const weeklyRows = [
  { period: "1か月（30日）", count: "約4.3回", ref: "IBJの仮交際の目安の下限" },
  { period: "1か月半（45日）", count: "約6.4回", ref: "IBJの仮交際の目安の上限" },
  { period: "2か月（60日）", count: "約8.6回", ref: "ムスベルが推奨する申し込み時期の上限、ベルロード縁結びサポートの成婚者の平均" },
];

// さっぽろ結婚支援センターの累計実績（2024年7月の開設から2026年11月30日時点）。割合は当サイトによる計算
const sapporoRows = [
  { stage: "お見合い成立", n: "4,066組", rate: "—" },
  { stage: "お友だち交際成立", n: "1,375組", rate: "—" },
  { stage: "真剣交際成立", n: "159組", rate: "お友だち交際成立の11.6%" },
  { stage: "成婚", n: "62組", rate: "真剣交際成立の39.0%" },
];

const TITLE = "真剣交際とは？何回目のデートで進むか｜公式の目安は3〜5回が中心、仮交際は1〜2か月（結婚相談所など9件を比較）";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所の真剣交際とは、お相手を一人に絞り結婚を前提に交際する段階です。進むまでのデートは3〜5回とする公式の案内が多く、8回や6〜10回とする例もあります。仮交際・真剣交際の期間の目安9件と、申し出の手順や他の交際の扱いなど10件のルールを公式情報で比較しています。",
  alternates: { canonical: "/knowledge/shinken-kousai/" },
};

const faqs = [
  {
    q: "真剣交際には何回目のデートで進みますか？",
    a: "結婚相談所の公式コラムでは、3〜5回とする案内が中心です。サンマリエは3回～4回、ムスベルは3〜4回程度とし、IBJは告白の目安を3回目、見極めの時期を4回目から5回目としています。一方、パートナーエージェントの2018年のコラムは週1回のデートで全部で8回くらい、東京フォリパートナーの記事の一つは6〜10回としています。いずれも規則ではなく目安で、IBJは回数だけで一律に判断しないよう案内しています。",
  },
  {
    q: "仮交際から真剣交際まではどれくらいの期間ですか？",
    a: "1〜2か月を目安とする案内が中心です。IBJは仮交際の期間を1ヶ月～1ヶ月半、サンマリエは1～2か月ほどとしています。ベルロード縁結びサポートは、成婚された方の仮交際期間の平均を2か月としています。自治体の結婚支援センターでは、真剣交際の前の「お友だち交際」を、札幌市は最大90日間、長崎県は30日間としています。",
  },
  {
    q: "真剣交際とは何ですか？仮交際との違いは？",
    a: "真剣交際は、お相手を一人に絞り、結婚を前提としたお付き合いをする段階です。仮交際は相性を確かめるためのお試しの期間で、複数の方と同時に交際できる相談所が多数です。真剣交際に進むと、IBJなどではほかのお相手との仮交際をすべて終了し、新しい紹介やお相手検索も停止します。オーネットのように、仮交際・真剣交際の区別を設けていない相談所もあります。",
  },
  {
    q: "真剣交際はどちらから、どのように申し込みますか？",
    a: "男女のどちらから申し出るかを規則で定めた記載は、当サイトが確認したページでは見当たりませんでした。パートナーエージェントのコラムは、結婚を前提としたお付き合いの申し出を「男女どちらかから行う」としています。IBJは、先にカウンセラーへ気持ちを共有し、カウンセラーを通じてお相手と気持ちをすり合わせたうえで、想いをストレートに伝えるよう案内しています。",
  },
  {
    q: "真剣交際に進んだ後に断ることはできますか？",
    a: "できます。ただしIBJは、真剣交際は結婚前提の交際のため安易にお断りをしないよう注意を促し、どうしても合わないと感じた場合は婚活カウンセラーに相談して慎重に判断するよう勧めています。終了はお相手に直接伝えず、相談所を通す方式が一般的です。一方、さっぽろ結婚支援センターは、事前にお相手に伝えたうえでシステムから中止の手続きを行うとしており、手順は運営者によって異なります。",
  },
  {
    q: "真剣交際の期間はどれくらいですか？",
    a: "IBJは仮交際終了から1ヶ月半～2ヶ月、リングベルは2〜3ヶ月、東京フォリパートナーはよくある質問で3か月間を目安としています。IBJは、仮交際と真剣交際を合わせた交際期間をお見合い日から3ヵ月間と定めており、延長を希望する場合は婚活カウンセラーへの相談が必要です。延長して通算6ヵ月を経過した場合は、成婚とみなされます。",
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
    "結婚相談所の真剣交際の定義、真剣交際に進むまでのデート回数と期間の目安、申し出の手順や他の交際の扱いなど真剣交際に入った後のルールを、連盟・相談所・自治体の結婚支援センターの公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shinken-kousai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "真剣交際とは・何回目のデートで進むか", item: "https://mu-su-bi-ba.com/knowledge/shinken-kousai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";

function DocLinks({ docs }: { docs: Doc[] }) {
  return (
    <ul className="space-y-1">
      {docs.map((d) => (
        <li key={d.url}>
          <a href={d.url} {...ext}>{d.label}</a>
        </li>
      ))}
    </ul>
  );
}

export default function KnowledgeShinkenKousai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "真剣交際とは・何回目のデートで進むか" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          真剣交際とは？何回目のデートで進むか｜回数・期間の目安と、真剣交際に入った後のルール
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（回数・期間の目安とルールは、同日に連盟・結婚相談所・自治体の結婚支援センターの公式サイトで確認。件数の集計と割合・回数の計算は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />真剣交際に進む目安は、デート3〜5回・仮交際1〜2か月です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>真剣交際とは</strong>、お相手を一人に絞り、結婚を前提としたお付き合いをする段階です。複数の方と同時に交際できる相談所が多い仮交際とは、この点が異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>何回目のデートか</strong>：公式コラムでは<strong>3〜5回</strong>とする案内が中心です。週1回のデートで8回くらい、6〜10回とする案内もあり、統一された規則はありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>何日くらいか</strong>：仮交際は<strong>1〜2か月</strong>が目安です。IBJは仮交際を1ヶ月～1ヶ月半、その後の真剣交際を1ヶ月半～2ヶ月としています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>真剣交際に入ると</strong>、ほかのお相手との交際を終了し、新しい紹介やお相手検索も停止するのが一般的です。IBJでは、決まっているお見合いもキャンセルとなります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>真剣交際とは：仮交際・成婚との違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは、真剣交際を「お相手を一人に絞り、結婚を前提としたお付き合い」と説明しています。仮交際（プレ交際）は、お見合いの後に相性を確かめるお試しの期間です。真剣交際では、結婚後のイメージをすり合わせ、双方の意思が固まるとプロポーズ・成婚へ進みます。
            </p>
            <p>
              呼び方や区切りは運営者によって異なります。札幌市と長崎県の結婚支援センターは、真剣交際の前の段階を「お友だち交際」と呼んでいます。オーネットは「仮交際」「真剣交際」という区別を設けず、会員同士の交際では、新しいお相手探しを休む「会員間交際休止」を毎月の申請制（最大12ヶ月）で用意しています。
            </p>
            <p>
              「成婚」との関係にも違いがあります。パートナーエージェントは、真剣交際中のお二人が婚約されたことを成婚としています。一方、エン婚活エージェントは「結婚を視野に入れて真剣なお付き合いをしていくことを決めた状態」を成婚とし、結婚の約束が成立して退会する状態を「婚約成立」と呼び分けています。活動全体の段階は<Link href="/knowledge/flow/" className={linkCls}>入会から成婚までの流れ</Link>、サービスの仕組みは<Link href="/knowledge/kekkonsoudanjo-toha/" className={linkCls}>結婚相談所とは</Link>のページでご説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={NAGASAKI_FAQ_URL} {...ext}>あいたか（長崎県）「よくある質問」</a>、<a href={ONET_COLUMN_URL} {...ext}>オーネット「結婚相談所の「真剣交際」「仮交際」とは？」</a>、<a href={ONET_QA_URL} {...ext}>同「よくある質問」</a>、<a href="https://www.p-a.jp/visitor/questions/" {...ext}>パートナーエージェント「よくある質問」</a>、<a href={EN_FAQ_URL} {...ext}>エン婚活エージェント「よくあるご質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>何回目のデート・何か月で真剣交際に進むか（9件の比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟・結婚相談所7件と自治体の結婚支援センター2件の公式ページで、真剣交際に進むまでのデート回数と、前後の期間の目安を確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所・センター</th>
                    <th className={th}>真剣交際に進むまでのデート回数</th>
                    <th className={th}>真剣交際に進むまでの期間</th>
                    <th className={th}>真剣交際の期間</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {guideRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={cell}>{r.count}</td>
                      <td className={cell}>{r.before}</td>
                      <td className={cell}>{r.after}</td>
                      <td className={td}><DocLinks docs={r.docs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              9件のうち、デート回数の目安を確認できたのは6件です。このうちIBJ・サンマリエ・ムスベル・リングベル・東京フォリパートナーの5件は3〜5回の範囲を挙げています。ただし、東京フォリパートナーは別の記事で6〜10回とも案内しています。いずれも公式コラムに記載された目安で、集計の対象や方法は示されていません。
            </p>
            <p>
              自治体のセンターでは、期間の上限が仕組みとして定められています。長崎県の「あいたか」は、30日間のお友だち交際の期間中に真剣交際へ進むかどうかを決める必要があり、申し込みへの回答を待つ間に30日の期限が来た場合は、交際が解消されると案内しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：表内の各公式ページ（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。サンマリエのコラムは2025年7月4日更新、ムスベルのコラムは2023年11月30日付の記事です。長崎県のページはJavaScriptで表示されるため、ブラウザで表示した内容を確認しました。ツヴァイの公式サイトは同日にアクセスが拒否されたため、掲載していません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>回数の目安に幅がある理由：期間と会う頻度で回数が変わります</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              回数の目安は、仮交際の期間と会う頻度の置き方によって変わります。IBJは、仮交際中はできるだけ週に1回は会うことを勧めています。週1回のペースで会った場合の回数を当サイトで計算すると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>仮交際の期間</th>
                    <th className={th}>週1回会った場合の回数</th>
                    <th className={th}>対応する公式の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyRows.map((r) => (
                    <tr key={r.period} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.period}</td>
                      <td className={td}>{r.count}</td>
                      <td className={cell}>{r.ref}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              パートナーエージェントの「8回くらい」は、週1回のデートを約2カ月続ける前提の回数です。2週間に1回のペースでは、同じ2か月でも4回程度となります。IBJも、2週間に1回のペースでは3ヶ月間で6回程度しか会えず、理解には足りないことが多いと説明しています。このため当サイトでは、回数だけでなく、<strong>仮交際の開始から1〜2か月の時点</strong>を判断の区切りとすることをおすすめしています。
            </p>
            <p>
              IBJは、真剣交際へは双方が前向きになったタイミングで進むよう案内しています。気持ちが高まっていない段階で告白すると、お断りされる場合もあるとしています。進む前にお相手と話しておきたい項目は、<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_KARI_URL} {...ext}>IBJ「結婚相談所の仮交際（プレ交際）って何？」</a>、<a href={IBJ_SHINKEN_URL} {...ext}>IBJ「結婚相談所の真剣交際とは？」</a>、<a href={PA_2018_URL} {...ext}>パートナーエージェント「プロポーズまでにかかる期間とデート回数」</a>（いずれも{CHECKED}確認）。表の回数は「日数÷7」（1か月＝30日）、2週間に1回の回数は「60日÷14」による当サイトの計算です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>お見合いから成婚までの日数で見る、真剣交際の時期</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJ結婚みらい研究所によると、2025年に成婚した方の交際日数の中央値は、男女とも<strong>約4ヶ月（124〜125日）</strong>です（初婚に限定した値）。この「交際日数」は、仮交際と真剣交際を合わせた期間です。分布では「90~119日」が最も多く、男性2,378人・女性2,351人でした。
            </p>
            <p>
              真剣交際だけの日数は、IBJの公開資料では確認できませんでした。参考になるのは、同研究所が別の分析で用いている「真剣交際の目安となる60日」です。中央値からこの60日を差し引くと64〜65日で、真剣交際に入る時期はお見合いから約2か月後と見積もれます。中央値と目安を組み合わせた<strong>当サイトによる計算</strong>のため、実績値ではありません。
            </p>
            <p>
              ベルロード縁結びサポートも、成婚された方の平均を仮交際2か月・真剣交際2か月としており、この見積もりと近い値です。IBJの交際期間のルールは「お見合い日から3ヵ月間」のため、中央値の約4か月はこれを超えています。延長を希望する場合は、婚活カウンセラーへの相談が必要です。日数の分布や一般の夫婦との違いは<Link href="/knowledge/kousai-kikan/" className={linkCls}>結婚までの交際期間</Link>のページでご紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：IBJ結婚みらい研究所「<a href={LAB_286} {...ext}>データで見る「代表的な成婚者像」</a>」、「<a href={LAB_511} {...ext}>データが示す「決断のタイムリミット」</a>」（交際の定義）、「<a href={LAB_1178} {...ext}>真の超モテ層の分析</a>」（60日の目安）、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（2025年実績）、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>、<a href={BELL_KARI_URL} {...ext}>ベルロード縁結びサポート「仮交際と真剣交際について」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>真剣交際に入ると変わること（10件のルール比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>申し出の手順、ほかのお相手の扱い、終了の手順を、連盟・結婚相談所6件と自治体の結婚支援センター4件の公式ページで確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所・センター</th>
                    <th className={th}>申し出・成立の手順</th>
                    <th className={th}>ほかのお相手・紹介の扱い</th>
                    <th className={th}>終了する場合の手順</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {ruleRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={cell}>{r.start}</td>
                      <td className={cell}>{r.others}</td>
                      <td className={cell}>{r.end}</td>
                      <td className={td}><DocLinks docs={r.docs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>成立には双方の合意が必要です。</strong>パートナーエージェントは、自分が真剣交際を希望しても、お相手の了承がなければ移行できないと説明しています。回答の期限を公式ページで確認できたのは、札幌市（7日以内）と長崎県（4日間）の2件でした。
            </p>
            <p>
              <strong>ほかのお相手への伝え方は、運営者によって異なります。</strong>IBJでは、交際中の方やお見合いが決まっている方へ、相談所を通じて終了・キャンセルが伝わります。大分県のセンターでは、ほかに交際中の会員がいる場合、自身で中止を伝えたうえでセンターにも連絡します。
            </p>
            <p>
              <strong>終了の手順も同じではありません。</strong>IBJ・NNR・サンマリエは、お相手に直接伝えず担当者を通すよう定めています。さっぽろ結婚支援センターは、事前にお相手に伝えてからシステムで手続きを行います。仮交際の段階での終了については<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>のページで比較しています。
            </p>
            <p>
              <strong>氏名や連絡先の開示が真剣交際の成立後になる例もあります。</strong>札幌市では氏名とメールアドレス、長崎県では本名と連絡先が、真剣交際の成立後にシステムから通知されます。なお、真剣交際に入っても宿泊を伴う旅行などの禁止は続きます。IBJは、宿泊や婚前交渉があった場合は成婚とみなすと定めています。詳しくは<Link href="/knowledge/konzen-kosho/" className={linkCls}>婚前交渉・宿泊のルール</Link>のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：表内の各公式ページ、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間中の禁止事項〉（いずれも{CHECKED}確認）。「記載を確認できず」は、確認したページに記載が見当たらなかったという意味で、ルールがないという意味ではありません。件数は当サイトが数えた値です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>真剣交際に進む組数の公表例（さっぽろ結婚支援センター）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>段階ごとの組数を公表している例として、さっぽろ結婚支援センターの累計実績（2024年7月の開設から2026年11月30日時点）をご紹介します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>段階</th>
                    <th className={th}>累計</th>
                    <th className={th}>割合（当サイトによる計算）</th>
                  </tr>
                </thead>
                <tbody>
                  {sapporoRows.map((r) => (
                    <tr key={r.stage} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.stage}</td>
                      <td className={td}>{r.n}</td>
                      <td className={td}>{r.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              お友だち交際から真剣交際に進んだ組は、累計で約9組に1組の割合です。交際が続いている組も含む累計どうしの割り算のため、最終的に進む確率を示す値ではありません。また、札幌市の仕組みは担当者が付く民間の相談所とは異なり、そのまま当てはめることはできません。民間の相談所の公表状況は<Link href="/knowledge/kari-kousai-kakuritsu/" className={linkCls}>仮交際から真剣交際に進む確率</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SAPPORO_URL} {...ext}>さっぽろ結婚支援センター</a> トップページ「センター開設（2024年7月）からの累計実績」（2026年11月30日時点、{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>真剣交際に進む前に、担当者へ確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>交際期間の残り日数</strong>：IBJ・NNRは、お見合い日を起点に3か月と定めています。真剣交際に入った日からの3か月ではない点にご注意ください。</li>
              <li><strong>お相手の気持ちの確認方法</strong>：申し出の前に、担当者を通じてお相手の意向を確認できるかどうかを確かめます。</li>
              <li><strong>ほかの交際・お見合いの終了手続き</strong>：担当者が伝えるのか、自分で伝えるのかを確認します。</li>
              <li><strong>回答の期限</strong>：申し込みを受けた場合に、いつまでに返事をする必要があるかを確認します。</li>
              <li><strong>「成婚」の定義と費用</strong>：どの時点で成婚とみなされ、成婚料が発生するかを規約で確認します。</li>
            </ul>
            <p>
              真剣交際に入った後のプロポーズの時期や準備については、<Link href="/knowledge/propose/" className={linkCls}>結婚相談所のプロポーズ</Link>のページでご説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間〉、<a href={NNR_F_URL} {...ext}>NNR 手引き（女性用）</a>〈交際期間について〉（いずれも{CHECKED}確認）。確認項目は、上の比較を基にした当サイトの整理です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>真剣交際に進むまでのデート回数を集計した統計（IBJの2023年度版成婚白書と、2025年データを扱う結婚みらい研究所の記事3本で確認できず）</li>
              <li>各社のコラムに記載された回数・期間の平均について、集計の対象者数・時期・方法</li>
              <li>真剣交際を始めてから成婚に至るまでの日数の分布</li>
              <li>エン婚活エージェント・長崎県・福井県・大分県の、真剣交際を終了する場合の手順</li>
            </ul>
            <p>会員向けの資料で定められている可能性があります。ご利用前に、所属する相談所・センターの担当者にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-dashin/" className={pill}>真剣交際の打診の手順</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/propose/" className={pill}>結婚相談所のプロポーズ</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/konkatsu-line-hindo/" className={pill}>婚活のLINE頻度と連絡がないとき</Link>
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉・宿泊のルール</Link>
            <Link href="/knowledge/kakemochi/" className={pill}>結婚相談所の掛け持ち</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 仮交際中に確認すること（規約上の交際ルールと、真剣交際の前に相手と話す項目）について、
// 連盟・結婚相談所の公式ページ（ルール＆マナー・会員向け手引き・利用規約・よくある質問）と
// 国立社会保障・人口問題研究所の公表データを 2026-12-15 に当サイトが直接取得して確認したもの（推測で埋めていない）。文言は原文に沿って要約。
// e-Stat の表は使っていない（statInfId なし）。統計は IPSS の「結果の概要」PDF とグラフデータ CSV のみ。
//
// ■ 交際ルール（rows の10件。「10件」は rows の件数＝当サイトが数えた値。行を変えたら本文・title の数も直す）
// ・IBJ ルール＆マナー https://www.ibjapan.com/success/manners 〈連絡先交換とファーストコール〉〈初デート〉〈交際状況の振り返り〉〈交際期間〉〈交際期間中の禁止事項〉〈交際のキャンセル料〉
//   婚活の流れ https://www.ibjapan.com/ibj/flow/ 〈5 仮交際（プレ交際）〉〈6 真剣交際〉（仮交際1ヶ月～1ヶ月半・真剣交際は仮交際終了から1ヶ月半～2ヶ月が目安）
//   よくある質問 https://www.ibjapan.com/faq/ 〈仮交際は何人まで同時に交際できますか？〉
//   プロポーズのPOINT https://www.ibjapan.com/success/propose/ 〈成婚した先輩が交際を見極めていたポイント〉〈真剣交際に進みたいと思ったら〉〈話し合える関係性作りがポイント〉（7項目）〈プロポーズまでに確認しておきたいこと〉
// ・NNR（日本仲人連盟）「NNR お見合い・交際～ご成婚までの手引き」女性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf
//   男性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf 〈交際を続けるためには最初が肝心〉〈真剣交際〉〈交際期間について〉〈交際期間の注意事項〉〈ご成婚に向けて〉
//   （PDF のプロパティ上の作成日 2026-10-06。同時交際の人数の記載は男女とも確認できず）
// ・日本仲人協会 https://omiaink.com/member/flow/ （「仮交際」というシステムはない・交際相手は原則1人）
// ・エン婚活エージェント よくあるご質問 https://en-konkatsu.com/faq/ Q43・Q47・Q51・Q52、会員規約 https://en-konkatsu.com/rule/ 第15条・第16条(7)（2026年7月1日改定）
//   （交際期間の定めは FAQ・規約で確認できず）
// ・ムスベル よくあるご質問 https://www.musbell.co.jp/faq/ 〈同じ時期に複数の方と交際することは可能ですか？〉〈交際から成婚までに、通常どれくらいの期間がかかりますか？〉〈お相手の連絡先はいつ、どのように知ることができるのですか？〉
// ・リングベル よくある質問 https://ringbell-marriage.com/faq 〈「交際（仮交際）」と「真剣交際」の違いは何ですか？〉〈入会時に必要な書類〉（男性は収入証明書が必須）、利用規約 https://ringbell-marriage.com/terms 第4条1項⑥
// ・P!っと縁結び よくあるご質問 https://pi-enmusubi.pipjapan.co.jp/faq 〈結婚相談所でのお見合い、プレ交際、真剣交際、成婚とは、どういう意味ですか?〉
//   コラム https://pi-enmusubi.pipjapan.co.jp/column/803 （お金のことは仮交際を重ねた後や真剣交際期間に話す話題、の記載）
// ・ベルロード縁結びサポート よくある質問 https://online.bell-road.com/sitsu/ 〈交際期間はどれくらいあるのですか？〉
//   「仮交際と真剣交際について」https://online.bell-road.com/%e4%bb%ae%e4%ba%a4%e9%9a%9b%e3%81%a8%e7%9c%9f%e5%89%a3%e4%ba%a4%e9%9a%9b%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/
//   （仮交際は基本2か月程で真剣交際へ進むか判断・真剣交際中に話し合う事項・合計上限6か月）
//   「交際がスタートしたら」https://online.bell-road.com/%e4%ba%a4%e9%9a%9b%e3%81%8c%e3%82%b9%e3%82%bf%e3%83%bc%e3%83%88%e3%81%97%e3%81%9f%e3%82%89/ 〈交際期間について〉〈交際期間中の注意事項〉〈交際状況の振り返りシステム〉
// ・naco-do 利用規約 https://naco-do.com/tos 第8条(12)(13)・第13条2項(6)（2026年10月22日改定。JavaScript描画のため chrome-headless-shell --dump-dom で取得）
//   （交際期間・同時交際の記載は規約で確認できず。https://naco-do.com/faq は headless でもトップと同じ内容が返り、FAQ を確認できず）
// ・東京フォリパートナー よくある質問 https://folli.jp/faq/ 〈交際期間はどのぐらいが目安ですか？重複交際は可能ですか？〉〈成婚はどのような定義ですか？〉〈仮交際中に意識すべきことは？〉
// ・オーネット よくある質問 https://onet.co.jp/service/qa/ 〈IBJ加盟相談所の会員とも出会えますか？〉（IBJ会員との交際は原則3ヶ月。表には入れず本文の注記のみ）
// ・ツヴァイ https://www.zwei.com/qa/ は 2026-12-15 に 403 で取得できず、掲載していない。
// ・「同時交際可7件」「3か月5件」は rows を当サイトが数えた値（同時交際可＝IBJ・エン・ムスベル・リングベル・P!っと・ベルロード・フォリ／3か月＝IBJ・NNR・ムスベル・リングベル・ベルロード）。
//
// ■ 統計：国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）」（2025年6月実施）
//   概要ページ https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html
//   結果の概要 PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf
//   グラフデータ CSV（cp932）https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure{番号}.csv
//   ・図表3-2（JNFS17gaiyoFigure3-2.csv、PDF p.45）列：調査回・生涯の結婚意思・項目・タイプ・度数・割合。
//     取得行：第17回(2025)・「いずれ結婚するつもり」・「女性の理想ライフコース」「男性がパートナーに望むライフコース」の各タイプの割合列。
//     女性：両立44.7・再就職26.4・専業主婦11.8・DINKs9.7／男性：両立46.9・再就職26.9・専業主婦4.8・DINKs6.2。
//     度数の合計は女性1,388・男性1,259（図表3-3の総数と一致することを当サイトで確認）。
//   ・図表3-4（JNFS17gaiyoFigure3-4.csv、p.48）列：平均希望子ども数・総数。第17回「いずれ結婚するつもり」男性1.64（1,247）・女性1.70（1,367）、第16回 男性1.83・女性1.79。
//   ・図表3-6（JNFS17gaiyoFigure3-6.csv、p.50）列：希望子ども数・度数・割合。第17回「いずれ結婚するつもり」の「子どもはいらない」男性211（16.8%）・女性230（16.6%）、
//     「2人」男性57.3%・女性53.5%。度数から再計算（211÷1,259、230÷1,388）して割合列と一致することを確認。
//   ・図表7-5（JNFS17gaiyoFigure7-5.csv、p.82）第17回 完結出生子ども数が結婚当時の予定子ども数を下回った割合：総数32.9%・妻の初婚年齢30歳以上47.4%（結婚持続期間15～19年の夫婦）。
//   ・図表12-1（JNFS17gaiyoFigure12-1.csv、p.127）18～34歳の未婚者（男性1,676・女性1,783）の「賛成」の割合列。
//     使用項目：5（自分だけの目標 男85.4・女88.7）・6（個性や生き方を半分犠牲 男49.9・女33.0）・8（子どもは持つべき 男51.1・女34.6）・
//     9（子どもが小さいうちは母親は家に 男51.7・女48.5）・10（性格の不一致くらいで別れるべきではない 男52.4・女38.1）。
//     男女差は割合列（小数第1位）どうしの差（当サイトによる計算）。例：8は 51.1−34.6＝16.5ポイント。
//   ・図表3-3（結婚相手の条件）は /knowledge/omiai-shitsumon/ で掲載済みのため、本ページでは「家事・育児の能力や姿勢」1項目（女性95.0%・男性88.6%、重視＋考慮）のみ引用。
//     値は omiai-shitsumon と同じ計算（JNFS17gaiyoFigure3-3.csv の（重視＋考慮の度数）÷総数、当サイトによる計算）。
// ・確認できなかったこと：仮交際中に確認した項目と真剣交際・成婚に進む割合の関係を示す公表データ、NNR の同時交際の可否、
//   エン婚活エージェント・naco-do の交際期間、IBJ「成婚した先輩が交際を見極めていたポイント」の対象者数・集計方法。

const CHECKED = "2026年12月15日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_PROPOSE_URL = "https://www.ibjapan.com/success/propose/";
const NNR_FEMALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NNR_MALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NAKOUDO_FLOW_URL = "https://omiaink.com/member/flow/";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const EN_RULE_URL = "https://en-konkatsu.com/rule/";
const MUSBELL_FAQ_URL = "https://www.musbell.co.jp/faq/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const PIP_FAQ_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const PIP_COLUMN_URL = "https://pi-enmusubi.pipjapan.co.jp/column/803";
const BELL_SITSU_URL = "https://online.bell-road.com/sitsu/";
const BELL_KARI_URL =
  "https://online.bell-road.com/%e4%bb%ae%e4%ba%a4%e9%9a%9b%e3%81%a8%e7%9c%9f%e5%89%a3%e4%ba%a4%e9%9a%9b%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/";
const BELL_START_URL =
  "https://online.bell-road.com/%e4%ba%a4%e9%9a%9b%e3%81%8c%e3%82%b9%e3%82%bf%e3%83%bc%e3%83%88%e3%81%97%e3%81%9f%e3%82%89/";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_CSV_BASE = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type RuleRow = {
  name: string;
  /** 仮交際中の同時交際 */
  multi: string;
  /** 交際期間 */
  period: string;
  /** 連絡・会う頻度 */
  contact: string;
  /** 禁止事項・成婚とみなされる行為 */
  ban: string;
  doc: string;
  url: string;
};

const rows: RuleRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    multi: "可能（人数制限なし）。真剣交際に進む時点でお相手を一人に絞り、ほかの仮交際はすべて終了",
    period: "お見合い日から3ヵ月がルール。目安は仮交際1ヶ月～1ヶ月半、真剣交際は仮交際終了から1ヶ月半～2ヶ月。延長は婚活カウンセラーに相談",
    contact: "仮交際成立後、婚活カウンセラーを通じて連絡先を交換し、当日に男性から原則電話で連絡。デート後はIBJシステムで振り返りをレポート",
    ban: "旅行・婚前交渉・金銭の授受や貸借は禁止。結婚の口約束・宿泊・同棲・通算6ヵ月の経過などは「成婚」とみなす",
    doc: "ルール＆マナー、婚活の流れ、よくある質問",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    multi: "手引きに記載なし",
    period: "お見合い日を起点に3か月（仮交際と真剣交際を含む）。お相手の同意があれば最長6か月まで延長可",
    contact: "相談室を通じて連絡先を交換。最初の連絡は男性から電話で、交際になった翌日以降の21時前後が目安。初デートは1週間以内が理想、近距離なら週1～2回程度",
    ban: "高額なプレゼントの授受・金品の貸し借り・性的関係の要求・営業勧誘は禁止。一度も会わずに交際をやめた場合は違約金",
    doc: "お見合い・交際～ご成婚までの手引き（女性用・男性用）",
    url: NNR_FEMALE_URL,
  },
  {
    name: "日本仲人協会",
    multi: "「仮交際」の仕組みはなく、交際相手は原則1人",
    period: "記載なし",
    contact: "婚活アドバイザーがお互いの連絡先を伝えて交際成立",
    ban: "—",
    doc: "成婚までの流れ",
    url: NAKOUDO_FLOW_URL,
  },
  {
    name: "エン婚活エージェント",
    multi: "「交際」の段階は複数名と可能。双方が1対1を希望した場合に「真剣交際」へ",
    period: "よくあるご質問・会員規約に定めを確認できず",
    contact: "交際成立後、システムで連絡先が開示される",
    ban: "宿泊を伴うデートは原則禁止。交際中止後は相手の連絡先を破棄し、連絡を取らない（規約 第16条(7)）",
    doc: "よくあるご質問 Q43・Q51・Q52、会員規約",
    url: EN_FAQ_URL,
  },
  {
    name: "ムスベル",
    multi: "可能。一定期間を設け、専任仲人が把握して結論を促す",
    period: "交際から成婚までを3ヶ月と規定（実際は約1～3か月）",
    contact: "お見合い翌日13時までの報告後、双方の専任仲人が連絡先を伝える",
    ban: "—",
    doc: "よくあるご質問",
    url: MUSBELL_FAQ_URL,
  },
  {
    name: "リングベル",
    multi: "「交際（仮交際）」は複数の方と同時に可能。「真剣交際」でほかの方との交際をやめる",
    period: "原則3ヶ月（利用規約 第4条）",
    contact: "交際中は担当エージェントがお相手の気持ちの確認や進め方を助言",
    ban: "結婚の口約束・宿泊・婚前交渉・同棲・通算6ヶ月の経過などは「成婚」とみなす",
    doc: "よくある質問、利用規約 第4条",
    url: RINGBELL_FAQ_URL,
  },
  {
    name: "P!っと縁結び",
    multi: "プレ交際の時点では複数の方とお見合いが可能。真剣交際でお一人に絞る",
    period: "記載なし（通算6ヶ月の経過は成婚とみなす）",
    contact: "—",
    ban: "結婚の口約束・宿泊・婚前交渉・同棲・通算6ヶ月の経過などは成婚の対象",
    doc: "よくあるご質問",
    url: PIP_FAQ_URL,
  },
  {
    name: "ベルロード縁結びサポート",
    multi: "仮交際中はほかの方とのお見合い・仮交際も可能。真剣交際中は不可",
    period: "仮交際と真剣交際を合わせて基本3ヶ月、最長6ヶ月。仮交際は基本2か月程で真剣交際へ進むか判断",
    contact: "連絡先の交換はシステム上で行う。初デートはシステムに入力し、デート後は振り返りをレポート",
    ban: "旅行・婚前交渉・金銭の授受や貸借は禁止。宿泊・同棲・通算6ヵ月の経過などは成婚とみなす",
    doc: "仮交際と真剣交際について、交際がスタートしたら",
    url: BELL_KARI_URL,
  },
  {
    name: "naco-do（ナコード）",
    multi: "利用規約に記載なし",
    period: "利用規約に記載なし",
    contact: "—",
    ban: "成婚とみなされる行為（宿泊・同棲・婚前交渉）と、交際中の物品・金銭の授受や貸借は禁止（第8条）。一度も会わずに交際終了は1件10,000円（第13条2項）",
    doc: "利用規約（2026年10月22日改定）",
    url: NACODO_TOS_URL,
  },
  {
    name: "東京フォリパートナー",
    multi: "仮交際（通常交際）中は重複交際が可能。重複交際の期間は2か月間",
    period: "仮交際3か月間・真剣交際3か月間が目安。交際期間が6か月を過ぎた時点で成婚とみなす",
    contact: "—",
    ban: "婚前交渉・結婚の口約束・同居・同棲・宿泊旅行は成婚とみなす",
    doc: "よくある質問",
    url: FOLLI_FAQ_URL,
  },
];

type TopicRow = { item: string; official: string; stat: string; when: string };

// 真剣交際の前に話しておきたい項目（IBJ「プロポーズのPOINT」の7項目に「子ども」を独立させて8行。ほかの公式記載と統計を当サイトが対応させたもの）
const topicRows: TopicRow[] = [
  {
    item: "子どもの希望（人数・時期）",
    official: "IBJ「未来の家族（子供、親の介護など）」",
    stat: "結婚の意思がある未婚者でも「子どもはいらない」が男性16.8%・女性16.6%。「結婚したら子どもは持つべきだ」への賛成は男性51.1%・女性34.6%",
    when: "仮交際のうちに考え方の方向性を、真剣交際で人数・時期を具体的に",
  },
  {
    item: "結婚後の働き方",
    official: "IBJ「働き方（共働き/パート/専業主婦(夫)）」、ベルロード縁結びサポート「結婚後の仕事」",
    stat: "結婚の意思がある女性の理想は「両立」44.7%・「再就職」26.4%・「専業主婦」11.8%。男性がパートナーに望むのは「両立」46.9%・「再就職」26.9%・「専業主婦」4.8%",
    when: "仮交際で仕事の続け方の希望を、真剣交際で転勤・勤務地も含めて",
  },
  {
    item: "家事・育児の分担",
    official: "IBJ「家事・育児の協力体制」",
    stat: "「子どもが小さいうちは母親は仕事を持たず家にいるのが望ましい」への賛成は男性51.7%・女性48.5%",
    when: "真剣交際",
  },
  {
    item: "住まい（エリア・同居の時期）",
    official: "IBJ「住まい（エリア・同居時期など）」、ベルロード縁結びサポート「住まいの場所をどこにするか」",
    stat: "本ページでは統計を使用していません",
    when: "真剣交際",
  },
  {
    item: "親との関わり（挨拶・介護）",
    official: "IBJ「親御様へご挨拶ができているか」、ベルロード縁結びサポート「両親への挨拶はいつにするのか」、NNR「成婚前に、お相手のご両親やご家族に一度お会いしておきましょう」",
    stat: "本ページでは統計を使用していません",
    when: "真剣交際",
  },
  {
    item: "家計管理・金銭感覚",
    official: "IBJ「家計管理（金銭感覚・お財布事情）」、P!っと縁結び（お金のことは仮交際を重ねた後や真剣交際期間に話す話題）",
    stat: "本ページでは統計を使用していません",
    when: "仮交際を重ねた後～真剣交際",
  },
  {
    item: "結婚式・ハネムーン",
    official: "IBJ「結婚式・ハネムーン」",
    stat: "本ページでは統計を使用していません",
    when: "真剣交際",
  },
  {
    item: "理想の結婚生活（生活リズム・休日・趣味）",
    official: "IBJ「理想の結婚生活（生活リズム、休日の過ごし方、趣味との関わりなど）」",
    stat: "「結婚しても自分だけの目標を持つべきだ」への賛成は男性85.4%・女性88.7%。「家庭のために自分の個性や生き方を半分犠牲にするのは当然だ」は男性49.9%・女性33.0%",
    when: "仮交際（デートの中で確かめやすい項目）",
  },
];

type ViewRow = { item: string; m: string; f: string; diff: string };
// 第17回出生動向基本調査 図表12-1（18～34歳の未婚者、男性1,676人・女性1,783人）「賛成」の割合。差（男性−女性）は当サイトによる計算
const viewRows: ViewRow[] = [
  { item: "結婚したら、子どもは持つべきだ", m: "51.1%", f: "34.6%", diff: "16.5" },
  { item: "結婚したら、家庭のためには自分の個性や生き方を半分犠牲にするのは当然だ", m: "49.9%", f: "33.0%", diff: "16.9" },
  { item: "いったん結婚したら、性格の不一致くらいで別れるべきではない", m: "52.4%", f: "38.1%", diff: "14.3" },
  { item: "少なくとも子どもが小さいうちは、母親は仕事を持たず家にいるのが望ましい", m: "51.7%", f: "48.5%", diff: "3.2" },
  { item: "結婚しても、人生には結婚相手や家族とは別の自分だけの目標を持つべきである", m: "85.4%", f: "88.7%", diff: "−3.3" },
];

const TITLE = "仮交際で確認すること｜真剣交際の前に話す7項目と、結婚相談所10件の交際ルール（期間・同時交際・禁止事項）";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "仮交際中に確認することを、IBJ・日本仲人連盟と結婚相談所各社の公式ルールで整理しました。交際期間はお見合いから原則3か月、仮交際は複数の方と同時に進められる相談所が多数です。真剣交際の前に話したい子ども・働き方・住まいなどの項目を、第17回出生動向基本調査の数値とあわせてご説明します。",
  alternates: { canonical: "/knowledge/kari-kousai-kakunin/" },
};

const faqs = [
  {
    q: "仮交際では、相手と何を確認すればよいですか？",
    a: "IBJは、ふたりで話し合っておきたい項目として、住まい（エリア・同居時期など）、未来の家族（子供、親の介護など）、働き方、家計管理、家事・育児の協力体制、結婚式・ハネムーン、理想の結婚生活の7つを挙げています。また、プレ交際中に「この人となら生活を共にしたいと思えるか」という視点で見極めることが大切としています。当サイトでは、仮交際では子どもの希望や働き方の考え方の方向性と、一緒にいて居心地がよいかを確かめ、住まいや家計などの具体的な話は真剣交際で進めることをおすすめしています。",
  },
  {
    q: "仮交際は何人まで同時にできますか？",
    a: "IBJは、仮交際に人数制限はないとしたうえで、多すぎるとお相手との関係が浅くなり、価値観や結婚観のすり合わせが十分にできないと案内しています。当サイトが2026年12月15日に確認したところ、リングベル・ムスベル・ベルロード縁結びサポート・エン婚活エージェント・P!っと縁結びも、仮交際（交際）の段階で複数の方との交際を認めていました。東京フォリパートナーは重複交際の期間を2か月間としています。一方、日本仲人協会は仮交際の仕組みがなく、交際相手は原則1人です。",
  },
  {
    q: "仮交際の期間はどれくらいですか？",
    a: "IBJはお見合い日から3ヵ月を交際期間のルールとし、仮交際は1ヶ月～1ヶ月半、真剣交際は仮交際終了から1ヶ月半～2ヶ月を目安としています。日本仲人連盟（NNR）もお見合い日を起点に3か月（仮交際と真剣交際を含む）とし、お相手の同意があれば最長6か月まで延長できるとしています。ベルロード縁結びサポートは、仮交際は基本2か月程で真剣交際へ進むかを判断するとしています。所属する相談所によって異なるため、担当者にご確認ください。",
  },
  {
    q: "子どもの希望は、いつ聞けばよいですか？",
    a: "子どもの希望を話す時期を定めた公式文書は、当サイトでは確認できませんでした。第17回出生動向基本調査では、「いずれ結婚するつもり」と回答した18～34歳の未婚者でも、男性の16.8%・女性の16.6%が「子どもはいらない」と回答しています。結婚の意思があっても子どもの希望が分かれることがあるため、当サイトでは、仮交際のうちに考え方の方向性を確かめ、真剣交際で人数や時期を具体的に話すことをおすすめしています。直接たずねにくい場合は、担当者を通じて確認する方法もあります。",
  },
  {
    q: "仮交際中に年収や貯金を聞いてもよいですか？",
    a: "P!っと縁結びは、金銭感覚や経済状況などの踏み込んだ話題は、仮交際を重ねた後や真剣交際期間など、関係を深めてから話すべき話題としています。年収は、リングベルのように男性の収入証明書の提出を必須としている相談所もあり、プロフィールで確認できます。IBJも、家計管理（金銭感覚・お財布事情）を、ふたりの将来について話し合う項目に挙げています。",
  },
  {
    q: "仮交際中に旅行や宿泊をしてもよいですか？",
    a: "IBJは交際期間中の旅行や婚前交渉を禁止しており、外泊や旅行に行った場合は成婚のご意思の有無にかかわらず成婚とみなすとしています。日本仲人連盟（NNR）は、宿泊を伴う旅行は別室でも成婚と同等としています。エン婚活エージェントも宿泊を伴うデートを原則禁止としています。各社の規約の比較は、婚前交渉・宿泊のルールのページでご説明しています。",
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
    "結婚相談所の仮交際中に確認すること（交際期間・同時交際・禁止事項などの規約上のルールと、真剣交際の前に相手と話す項目）を、連盟・相談所の公式文書と第17回出生動向基本調査で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kari-kousai-kakunin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "仮交際で確認すること", item: "https://mu-su-bi-ba.com/knowledge/kari-kousai-kakunin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKariKousaiKakunin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "仮交際で確認すること" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          仮交際で確認すること｜真剣交際の前に話す7項目と、結婚相談所10件の交際ルール
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（交際ルールは同日に連盟・相談所の公式サイトの規約・よくある質問・会員向け手引きで確認。統計は国立社会保障・人口問題研究所の公表データ。件数の集計と項目の対応づけは当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />仮交際では「規約上のルール」と「結婚後の生活の考え方」の2つを確認します
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>規約上のルール</strong>：交際期間は、IBJ・日本仲人連盟（NNR）などで<strong>お見合い日から原則3か月</strong>です。仮交際は複数の方と同時に進められる相談所が多く、真剣交際に進む時点でお一人に絞ります。旅行・宿泊・婚前交渉は禁止され、<strong>成婚とみなされる</strong>規約が一般的です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相手と話す項目</strong>：IBJは、住まい・未来の家族（子ども・親の介護）・働き方・家計管理・家事育児の協力体制・結婚式・理想の結婚生活の<strong>7項目</strong>を、ふたりで話し合う項目として挙げています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>子どもと働き方は考えが分かれやすい項目です</strong>。第17回出生動向基本調査では、結婚の意思がある未婚者でも「子どもはいらない」が<strong>男性16.8%・女性16.6%</strong>でした。「結婚したら子どもは持つべきだ」への賛成は男性51.1%・女性34.6%で、16.5ポイントの差があります（差は当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトでは、仮交際のうちに子どもと働き方の<strong>考え方の方向性</strong>を確かめ、住まい・家計・親への挨拶などの具体的な話は真剣交際で進めることをおすすめしています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仮交際と真剣交際の違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは、仮交際（プレ交際）を「お相手との相性を確かめるためのお試し交際の期間」と説明し、お見合い後にお互いが「もう一度会いたい」となれば仮交際へ進むとしています。真剣交際は、お相手を一人に絞り、結婚を前提としたお付き合いをする段階で、ほかのお相手との仮交際はすべて終了します。
            </p>
            <p>
              IBJの「プロポーズのPOINT」では、真剣交際は「結婚相手として意識する告白」であり、好きという勢いだけでなく「この人となら生活を共にしたいと思えるか」という視点でもプレ交際中に見極めることが大切としています。仮交際は、真剣交際に進むかどうかを判断するための期間です。お見合いから交際に進む割合や各段階の定義は、<Link href="/knowledge/kari-kousai-kakuritsu/" className={linkCls}>仮交際から真剣交際に進む確率</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>〈仮交際（プレ交際）〉〈真剣交際〉、<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>〈真剣交際に進みたいと思ったら〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仮交際の公式ルール（連盟・相談所10件の比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟・協会と結婚相談所の公式文書で、仮交際中の同時交際・交際期間・連絡の取り方・禁止事項を確認しました。「—」は確認したページに記載がなかった項目です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所</th>
                    <th className={th}>仮交際中の同時交際</th>
                    <th className={th}>交際期間</th>
                    <th className={th}>連絡・会う頻度</th>
                    <th className={th}>禁止事項・成婚とみなされる行為</th>
                    <th className={th}>確認した文書</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={cell}>{r.multi}</td>
                      <td className={cell}>{r.period}</td>
                      <td className={cell}>{r.contact}</td>
                      <td className={cell}>{r.ban}</td>
                      <td className={td}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              10件のうち、仮交際（交際）の段階で複数の方との同時交際を認める記載を確認できたのは7件（IBJ・エン婚活エージェント・ムスベル・リングベル・P!っと縁結び・ベルロード縁結びサポート・東京フォリパートナー）です。交際期間を「3か月」とする記載は、IBJ・NNR・ムスベル・リングベル・ベルロード縁結びサポートの5件で確認しました。オーネットも、IBJ加盟相談所の会員との交際は原則3ヶ月としています（オーネット会員同士の交際は進め方が異なると案内しています）。
            </p>
            <p>
              エン婚活エージェントは、成婚を「会員同士が、結婚を視野に入れて交際を継続していくこと」を当社が双方から確認した場合と定義しており（会員規約 第15条）、IBJ加盟の相談所とは成婚の考え方が異なります。仮交際を終える場合の伝え方や費用は<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>、宿泊・婚前交渉のルールは<Link href="/knowledge/konzen-kosho/" className={linkCls}>婚前交渉・宿泊のルール</Link>のページで詳しく比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：表内の各公式文書のほか、<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、<a href={NNR_MALE_URL} {...ext}>NNR 手引き（男性用）</a>、<a href={EN_RULE_URL} {...ext}>エン婚活エージェント 会員規約</a>（2026年7月1日改定）、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル 利用規約</a>、<a href={BELL_START_URL} {...ext}>ベルロード縁結びサポート「交際がスタートしたら」</a>、<a href={BELL_SITSU_URL} {...ext}>同「よくある質問」</a>、<a href={ONET_QA_URL} {...ext}>オーネット「よくある質問」</a>（いずれも{CHECKED}確認）。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。件数は当サイトが数えた値です。ツヴァイの公式サイトは同日にアクセスが拒否されたため、掲載していません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">担当者に確認しておきたい規約上のルール</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>上の比較のとおり、交際のルールは相談所によって異なります。お相手が別の相談所の会員の場合は双方のルールが関係するため、当サイトでは、仮交際が始まった時点で次の点を担当者に確認することをおすすめしています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>交際期間の起算日と期限</strong>：IBJ・NNRはお見合い日が起点です。延長できるかどうかと、延長の上限（NNRは最長6か月）も確認します。</li>
              <li><strong>同時交際の可否と期限</strong>：東京フォリパートナーのように、重複交際の期間（2か月間）を定めている例があります。</li>
              <li><strong>成婚とみなされる行為</strong>：結婚の口約束・宿泊・同棲などは、意思の有無にかかわらず成婚料の対象になる規約が一般的です。</li>
              <li><strong>一度も会わずに交際をやめた場合の費用</strong>：NNRは違約金が発生するとし、naco-doは1件10,000円と定めています。IBJも所定のキャンセル料がかかるとしています。</li>
              <li><strong>連絡の取り方と報告の方法</strong>：IBJ・ベルロード縁結びサポートは、デート後にシステムで振り返りをレポートする仕組みです。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間〉〈交際期間中の禁止事項〉〈交際のキャンセル料〉〈交際状況の振り返り〉、<a href={NNR_FEMALE_URL} {...ext}>NNR 手引き（女性用）</a>、<a href={NACODO_TOS_URL} {...ext}>naco-do 利用規約</a> 第13条2項(6)、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">真剣交際の前に相手と話しておきたい項目</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの「プロポーズのPOINT」が挙げる7項目（表では「未来の家族」を子どもと親に分けています）を基に、ほかの相談所の公式記載と、国立社会保障・人口問題研究所「第17回出生動向基本調査」（2025年実施）の関連する数値を当サイトで対応させました。「話す時期の目安」は、IBJ・ベルロード縁結びサポート・P!っと縁結びの記載を基にした当サイトの整理です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>確認する項目</th>
                    <th className={th}>公式で挙げている例</th>
                    <th className={th}>関連する統計（第17回出生動向基本調査）</th>
                    <th className={th}>話す時期の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {topicRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><strong>{r.item}</strong></td>
                      <td className={cell}>{r.official}</td>
                      <td className={cell}>{r.stat}</td>
                      <td className={cell}>{r.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ベルロード縁結びサポートも、真剣交際中は「より踏み込んだ結婚観」について、両親への挨拶の時期・住まいの場所・結婚後の仕事や生活などを話し合い、二人の結婚像を具体的にするよう案内しています。IBJは、成婚した人が交際中にできていたこととして、デートは週1回くらい、電話やメッセージ交換がほぼ毎日、二人の将来（仕事、住まい、家族のこと等）を話すことができていた、などを挙げています（対象者数や集計方法は公開ページに記載がありません）。
            </p>
            <p>
              東京フォリパートナーは、仮交際は「理解を深める期間」であり、条件確認だけでなく会話のテンポや価値観のすり合わせを行うことが重要としています。年収・学歴など、お見合いの前にプロフィールで確認できる項目は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>のページで整理しています。同ページで紹介している「結婚相手の条件」（第17回出生動向基本調査 図表3-3）では、「家事・育児の能力や姿勢」を重視・考慮する割合が女性95.0%・男性88.6%（当サイトによる計算）で、家事・育児の分担は仮交際以降に確かめておきたい項目です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>〈話し合える関係性作りがポイント〉〈成婚した先輩が交際を見極めていたポイント〉〈プロポーズまでに確認しておきたいこと〉、<a href={BELL_KARI_URL} {...ext}>ベルロード縁結びサポート「仮交際と真剣交際について」</a>、<a href={PIP_COLUMN_URL} {...ext}>P!っと縁結び コラム「お見合いで成功しやすい話題＆NG話題」</a>、<a href={NNR_FEMALE_URL} {...ext}>NNR 手引き</a>〈ご成婚に向けて〉、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>、統計は次の節の出典（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">子どもと働き方の希望は、結婚の意思があっても分かれます</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回出生動向基本調査で、「いずれ結婚するつもり」と回答した18～34歳の未婚者（男性1,259人・女性1,388人）の希望子ども数をみると、「2人」が男性57.3%・女性53.5%で最も多い一方、「子どもはいらない」も<strong>男性16.8%・女性16.6%</strong>でした。平均希望子ども数は男性1.64人（前回1.83人）・女性1.70人（前回1.79人）に減少しています。
            </p>
            <p>
              結婚後の働き方では、結婚の意思がある女性が理想とするライフコースは「両立コース」（結婚し子どもを持つが、仕事も続ける）が44.7%で最も多く、「再就職コース」26.4%、「専業主婦コース」11.8%、「DINKsコース」（結婚するが子どもは持たず、仕事を続ける）9.7%でした。結婚の意思がある男性がパートナーに望むライフコースも「両立コース」46.9%が最多で、「再就職コース」26.9%、「DINKsコース」6.2%、「専業主婦コース」4.8%です。最多の回答は男女で一致していますが、回答は複数のコースに分かれています。共働きの統計は<Link href="/knowledge/tomobataraki/" className={linkCls}>婚活で共働きを希望する方へ</Link>、転勤がある場合の確認点は<Link href="/knowledge/tenkin/" className={linkCls}>転勤族の結婚</Link>のページでご紹介しています。
            </p>
            <p>18～34歳の未婚者に結婚や家族についての考え方をたずねた結果のうち、男女で差が大きい項目と、結婚生活に関わる項目は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>考え方</th>
                    <th className={th}>男性の賛成</th>
                    <th className={th}>女性の賛成</th>
                    <th className={th}>男女差（男性−女性、ポイント）</th>
                  </tr>
                </thead>
                <tbody>
                  {viewRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.f}</td>
                      <td className={td}>{r.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「結婚したら子どもは持つべきだ」と「家庭のためには自分の個性や生き方を半分犠牲にするのは当然だ」は、男性では賛成が約5割、女性では3割台で、男女の差は16ポイントを超えています。同じ相談所で出会ったお相手でも、こうした考え方が一致しているとは限りません。
            </p>
            <p>
              夫婦調査では、結婚15～19年の夫婦のうち、実際の子どもの数が結婚当時に予定していた数を下回った夫婦が32.9%で、妻の初婚年齢が30歳以上の夫婦では47.4%でした。子どもの希望は、人数だけでなく時期も含めて早めに共有しておくことが大切です。結婚までの交際期間の統計は<Link href="/knowledge/kousai-kikan/" className={linkCls}>結婚までの交際期間</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：国立社会保障・人口問題研究所「<a href={IPSS_URL} {...ext}>第17回出生動向基本調査（結婚と出産に関する全国調査）</a>」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表3-2・3-4・3-6・7-5・12-1、同グラフデータ（<a href={`${IPSS_CSV_BASE}JNFS17gaiyoFigure3-6.csv`} {...ext}>図表3-6 CSV</a>ほか）（{CHECKED}確認）。図表3-2・3-4・3-6は「いずれ結婚するつもり」と回答した18～34歳の未婚者、図表12-1は18～34歳の未婚者全体（男性1,676人・女性1,783人）、図表7-5は結婚持続期間15～19年の夫婦が対象です。男女差は表の割合どうしの差で、当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>仮交際中にどの項目を確認したかと、真剣交際・成婚に進む割合との関係を示す公表データ</li>
              <li>NNR（日本仲人連盟）の仮交際中の同時交際の可否（会員向け手引きに記載なし）</li>
              <li>エン婚活エージェント・naco-doの交際期間の定め（よくあるご質問・利用規約に記載なし）</li>
              <li>IBJ「成婚した先輩が交際を見極めていたポイント」の対象者数・集計方法</li>
            </ul>
            <p>会員向けの資料や担当者からの案内で定められている可能性があるため、「定めがない」という意味ではありません。ご利用前に、所属する相談所の担当者にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konkatsu-line-hindo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活のLINE頻度と連絡がないとき</Link>
            <Link href="/knowledge/omiai-moshikomi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いは女性から申し込める？</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉・宿泊のルール</Link>
            <Link href="/knowledge/tomobataraki/" className={pill}>婚活で共働きを希望する方へ</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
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

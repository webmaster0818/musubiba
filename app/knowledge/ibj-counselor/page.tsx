import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// IBJ（日本結婚相談所連盟）の相談所のカウンセラー（仲人）の役割・担当制・担当変更・資格について、
// IBJ・JLCA・相談所の公式ページを 2026-12-25 に当サイトが直接取得して確認したもの（推測で埋めていない）。
//
// ■ IBJ の公式ページ
// ・婚活カウンセラーのサポート https://www.ibjapan.com/reason/susume/ 〈専任制／非専任制〉「IBJの結婚相談所は多くの場合「専任制」を採用」〈3つのサポート〉
// ・公式ブログ https://www.ibjapan.com/marriage/p_3832/ 「IBJの結婚相談所は「専任制」を採用しています」〈カウンセラーが担当する会員数の確認〉
// ・公式ブログ https://www.ibjapan.com/marriage/p_6093/ （投稿日 2019/04/24）〈担当カウンセラーを変更してもらう〉
// ・お見合いと交際のルール＆マナー https://www.ibjapan.com/success/manners/ 、よくある質問 https://www.ibjapan.com/faq/ 、信頼と安心へのこだわり https://www.ibjapan.com/reason/quality/
// ・相談所の紹介窓口 https://www.ibjapan.com/area/guide/ 〈相性を見極める3つのポイント〉「別のカウンセラーをご紹介」
// ・開業 https://www.ibjapan.com/kaisetu/ （加盟相談所4,910社・登録会員111,442名 2026年11月）、よくある質問 /kaisetu/kaisetu_faq/ （資格不要・未経験96.9%・研修415回・加盟金 税抜）、/kaisetu/reason/kameiflow/
// ■ 直営店：有価証券報告書 第20期 https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XUID.pdf 〈(2)直営店事業〉IBJメンバーズ・サンマリエ・ZWEI の3ブランド
//   IBJメンバーズ https://www.loungemembers.com/counselor-intro （指名不可）、/service （資格取得率94.8％は画像の代替テキストと画像で確認）、/price （約60人）、/faq
//   公式ブログ https://www.loungemembers.com/blog/p_11733 （2026.09.10）、p_3946 （2022.12.01・上限60名）
//   サンマリエ https://www.sunmarie.co.jp/qa/ 〈担当者と相性が合わないかも…〉（回答はページ内データ）、/staff/ 。ツヴァイ https://www.zwei.com/price/ ・/service/ （curl は403のため headless で取得）
// ■ 資格：JLCA https://www.counselors.jp/qualification/ 、/beginner/ 、/intermediate/ 、/curriculum/ （認定教育機関は株式会社IBJの1件）、
//   /list/ （登録番号を級ごとに重複除外で数えて初級1,711件・中級548件。scripts/jlca_count.py）
// ■ 18社の比較：counselor18.csv・scripts/count18.py（担当制 専任12・プラン別2・専任の記載なし3・置かない1／担当変更 案内あり6・別窓口1・記載なし9・代表が一貫1・専任担当なし1／受け持ち人数4社／面談の回数・頻度7社）
//   対象は当サイトのレビュー対象24社のうち、IBJの直営またはIBJ加盟を公式ページで確認できた社。残り6社は naco-do・スマリッジ・エン婚活エージェント・ムスベル・パートナーエージェント・FIORE
// 行を変えたら title・description・本文の件数も直す。

const CHECKED = "2026年12月25日";
const IBJ_SUPPORT_URL = "https://www.ibjapan.com/reason/susume/";
const IBJ_COUNSELOR_BLOG_URL = "https://www.ibjapan.com/marriage/p_3832/";
const IBJ_HEIYOU_URL = "https://www.ibjapan.com/marriage/p_6093/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_QUALITY_URL = "https://www.ibjapan.com/reason/quality/";
const IBJ_GUIDE_URL = "https://www.ibjapan.com/area/guide/";
const IBJ_KAISETU_URL = "https://www.ibjapan.com/kaisetu/";
const IBJ_KAISETU_FAQ_URL = "https://www.ibjapan.com/kaisetu/kaisetu_faq/";
const IBJ_KAMEI_FLOW_URL = "https://www.ibjapan.com/kaisetu/reason/kameiflow/";
const IBJ_DATA_URL = "https://www.ibjapan.com/kaisetu/reason/data/";
const YUHO_URL = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XUID.pdf";
const JLCA_URL = "https://www.counselors.jp/qualification/";
const JLCA_BEGINNER_URL = "https://www.counselors.jp/qualification/beginner/";
const JLCA_INTERMEDIATE_URL = "https://www.counselors.jp/qualification/intermediate/";
const JLCA_CURRICULUM_URL = "https://www.counselors.jp/qualification/curriculum/";
const JLCA_LIST_URL = "https://www.counselors.jp/qualification/list/";
const MEMBERS_INTRO_URL = "https://www.loungemembers.com/counselor-intro";
const MEMBERS_SERVICE_URL = "https://www.loungemembers.com/service";
const MEMBERS_PRICE_URL = "https://www.loungemembers.com/price";
const MEMBERS_FAQ_URL = "https://www.loungemembers.com/faq";
const MEMBERS_BLOG_URL = "https://www.loungemembers.com/blog/p_11733";
const SUN_QA_URL = "https://www.sunmarie.co.jp/qa/";
const SUN_STAFF_URL = "https://www.sunmarie.co.jp/staff/";
const ZWEI_PRICE_URL = "https://www.zwei.com/price/";
const ONET_PRICE_URL = "https://onet.co.jp/service/entry/";
const ONET_COLUMN_URL = "https://onet.co.jp/marriage_column/4967/";
const TULIP_COUNSELOR_URL = "https://bridal-tulip.info/OurCounsellors.htm";
const TULIP_PLAN_URL = "https://bridal-tulip.info/BasicPlan.htm";
const EXC_COLUMN_URL = "https://www.excellence-aoyama.jp/column/marriage_adviser";
const EXC_TOP_URL = "https://www.excellence-aoyama.jp/";
const HERO_ADVISER_URL = "https://heromarriage.jp/usage-guide10/";
const HERO_PLAN_URL = "https://heromarriage.jp/newplan/";
const WEALSMA_FAQ_URL = "https://www.wealsma.com/faq/";
const WEALSMA_PLAN_URL = "https://www.wealsma.com/plan-2/";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";
const RINGBELL_COMMIT_URL = "https://ringbell-marriage.com/plan/commitment";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_PRICE_URL = "https://ringbell-marriage.com/price";
const SEVEN_URL = "https://seven-007.net/support/";
const SEVEN_PRICE_URL = "https://seven-007.net/price/";
const PITTO_PLAN_URL = "https://pi-enmusubi.pipjapan.co.jp/plan";
const PITTO_TOP_URL = "https://pi-enmusubi.pipjapan.co.jp/";
const CFM_FAQ_URL = "https://cf-m.jp/faq";
const CFM_PRICE_URL = "https://cf-m.jp/price";
const NIKO_URL = "https://www.niko-bridal.jp/";
const PROPP_URL = "https://prop-p.com/price/";
const MARZ_URL = "https://marzcafe.com/service/";
const NOTA_URL = "https://n-otakanomori.com/faq/";
const BELL_URL = "https://online.bell-road.com/sitsu/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type StageRow = { stage: string; counselor: string; member: string };

const stageRows: StageRow[] = [
  {
    stage: "活動の準備",
    counselor: "結婚観・価値観の聞き取り、活動計画の設計、プロフィールの作成と添削、第一印象の助言",
    member: "必要書類の提出、写真撮影。登録した情報が変わったときは直ちに連絡する",
  },
  {
    stage: "お相手探し・お見合い",
    counselor: "お相手の紹介、場所と日程の調整、交際を希望するかどうかの返事の代行",
    member: "検索と申し込み。お見合いの結果は、遅くとも翌日の午後1時までに報告する",
  },
  {
    stage: "交際中",
    counselor: "進め方の助言、相手の相談所と連携した気持ちの確認、交際を終えるときのお断りの連絡",
    member: "デートの振り返りの報告。お相手に直接断らず、カウンセラーに連絡する",
  },
  {
    stage: "プロポーズ・成婚",
    counselor: "時期と場面の相談、ご両親への挨拶の助言",
    member: "原則3か月の交際期間内に、成婚の意思を伝える。延長したい場合も相談する",
  },
];

type Src = { label: string; url: string };
type AgencyRow = {
  slug: string;
  name: string;
  /** 集計用の区分（counselor18.csv と同じ） */
  tantou: "専任" | "プラン別" | "専任の記載なし" | "専任なし";
  change: "案内あり" | "別窓口" | "記載なし" | "代表が一貫" | "専任担当なし";
  hasCount: boolean;
  hasFreq: boolean;
  tantouText: string;
  changeText: string;
  meetText: string;
  src: Src[];
};

const agencyRows: AgencyRow[] = [
  {
    slug: "bridal-tulip",
    name: "Bridalチューリップ",
    tantou: "専任",
    change: "案内あり",
    hasCount: false,
    hasFreq: true,
    tantouText: "専任。担当以外にも相談できる「サブカウンセラー制度」がある",
    changeText: "相性の違いや違和感があれば、いつでも変更できる",
    meetText: "定期面談は月1回が目安。面談は無制限で、電話・オンラインも可",
    src: [{ label: "カウンセラー紹介", url: TULIP_COUNSELOR_URL }, { label: "基本プラン", url: TULIP_PLAN_URL }],
  },
  {
    slug: "hero-marriage",
    name: "ヒーローマリッジ",
    tantou: "専任",
    change: "案内あり",
    hasCount: true,
    hasFreq: true,
    tantouText: "専任のアドバイザー。1人あたり30人～50人程度",
    changeText: "「アドバイザー変更制度」があり、いつでも変更できる",
    meetText: "定期面談はライトがなし、スタンダードが月1回、プロが月2回。LINE相談は全プラン",
    src: [{ label: "担当アドバイザー", url: HERO_ADVISER_URL }, { label: "料金", url: HERO_PLAN_URL }],
  },
  {
    slug: "wellsma",
    name: "ウェルスマ",
    tantou: "専任",
    change: "案内あり",
    hasCount: false,
    hasFreq: false,
    tantouText: "専任。年代や属性を踏まえて相談所が担当を決める",
    changeText: "相性が合わない場合は、交代の相談に応じる",
    meetText: "マイペースプランはLINEのみ。ほかの2プランはLINE・電話・ビデオ通話（通話は1回30分・予約制）",
    src: [{ label: "よくある質問", url: WEALSMA_FAQ_URL }, { label: "プラン内容", url: WEALSMA_PLAN_URL }],
  },
  {
    slug: "excellence-aoyama",
    name: "エクセレンス青山",
    tantou: "専任",
    change: "案内あり",
    hasCount: false,
    hasFreq: false,
    tantouText: "専任カウンセラー",
    changeText: "担当の変更を相談できる。担当に話しにくい内容は、カスタマーサポート窓口でも受け付ける",
    meetText: "メール、電話、対面。回数・頻度の記載を確認できず",
    src: [{ label: "公式コラム", url: EXC_COLUMN_URL }, { label: "公式サイト", url: EXC_TOP_URL }, { label: "料金", url: "https://www.excellence-aoyama.jp/price.html" }],
  },
  {
    slug: "folli-partner",
    name: "東京フォリパートナー",
    tantou: "専任",
    change: "案内あり",
    hasCount: true,
    hasFreq: false,
    tantouText: "初回の説明から成婚まで同じ担当。1人あたり30名程度。指名は11,000円（税込）",
    changeText: "希望に応じた都度の変更は受けていない。理由や状況から必要と判断した場合は変更できる",
    meetText: "回数・頻度の記載を確認できず",
    src: [{ label: "よくある質問", url: FOLLI_FAQ_URL }],
  },
  {
    slug: "ringbell",
    name: "リングベル",
    tantou: "プラン別",
    change: "案内あり",
    hasCount: false,
    hasFreq: true,
    tantouText: "ハイブリッドとコミットメントは専属。ベーシックは専属の担当がつかない（2026年12月1日以降の入会者）",
    changeText: "コミットメントプランの案内に「可能」と記載。ハイブリッドの扱いは確認できず",
    meetText: "ベーシックは初月と真剣交際時の2回、ほかの2プランは月1回。LINE相談は全プラン",
    src: [
      { label: "コミットメントプラン", url: RINGBELL_COMMIT_URL },
      { label: "よくある質問", url: RINGBELL_FAQ_URL },
      { label: "料金", url: RINGBELL_PRICE_URL },
    ],
  },
  {
    slug: "sunmarie",
    name: "サンマリエ（直営）",
    tantou: "専任",
    change: "別窓口",
    hasCount: false,
    hasFreq: false,
    tantouText: "少人数の専任担当制（人数の記載は確認できず）",
    changeText: "変更の可否ではなく、総合的な相談や意見を受ける「カスタマーサポート」の窓口を案内",
    meetText: "対面、オンライン、アプリのチャット、電話。回数・頻度の記載は確認できず",
    src: [{ label: "よくある質問", url: SUN_QA_URL }, { label: "カウンセラー紹介", url: SUN_STAFF_URL }],
  },
  {
    slug: "ibj-members",
    name: "IBJメンバーズ（直営）",
    tantou: "専任",
    change: "記載なし",
    hasCount: true,
    hasFreq: false,
    tantouText: "専任。1人あたり約60人。指名は受け付けず、相談所が組み合わせを決める",
    changeText: "自社の手続きの記載を確認できず。公式ブログは、相談所を変える前に担当を変える方法を一般論として紹介",
    meetText: "回数・頻度の記載を確認できず",
    src: [
      { label: "カウンセラーの紹介", url: MEMBERS_INTRO_URL },
      { label: "料金", url: MEMBERS_PRICE_URL },
      { label: "公式ブログ", url: MEMBERS_BLOG_URL },
    ],
  },
  {
    slug: "zwei",
    name: "ツヴァイ（直営）",
    tantou: "専任",
    change: "記載なし",
    hasCount: false,
    hasFreq: false,
    tantouText: "IBJプランの説明に、専任のカウンセラーがつくと記載",
    changeText: "記載を確認できず",
    meetText: "回数・頻度の記載を確認できず",
    src: [{ label: "料金", url: ZWEI_PRICE_URL }],
  },
  {
    slug: "onet",
    name: "オーネット",
    tantou: "プラン別",
    change: "記載なし",
    hasCount: false,
    hasFreq: true,
    tantouText: "アクティブとスタンダードは「担当アドバイザー」、招待制のプレステージは「専任担当アドバイザー」",
    changeText: "自社の手続きの記載を確認できず。公式コラムは「多くの結婚相談所」では申し出ができると説明",
    meetText: "「婚活1on1」（1回30分）はアクティブとスタンダードが月1回・月2,200円（税込）、プレステージは無制限",
    src: [{ label: "料金・プラン", url: ONET_PRICE_URL }, { label: "公式コラム", url: ONET_COLUMN_URL }],
  },
  {
    slug: "seven",
    name: "セブン結婚相談所",
    tantou: "専任",
    change: "記載なし",
    hasCount: false,
    hasFreq: false,
    tantouText: "男性スタッフ1名と女性スタッフ1名の計2名が担当",
    changeText: "記載を確認できず",
    meetText: "電話・メッセージ・Zoom面談などの相談は無料。回数・頻度の記載は確認できず",
    src: [{ label: "サポート内容", url: SEVEN_URL }, { label: "料金", url: SEVEN_PRICE_URL }],
  },
  {
    slug: "pitto",
    name: "P!っと縁結び",
    tantou: "専任",
    change: "記載なし",
    hasCount: false,
    hasFreq: true,
    tantouText: "専任カウンセラー",
    changeText: "記載を確認できず",
    meetText: "定期カウンセリング（1時間）の目安は、ベーシックプランが2か月に1回、エントリープランが6か月に1回。30分以内の都度相談は無制限",
    src: [{ label: "プラン・料金", url: PITTO_PLAN_URL }, { label: "公式サイト", url: PITTO_TOP_URL }],
  },
  {
    slug: "code-for-marriage",
    name: "Code For Marriage",
    tantou: "専任",
    change: "記載なし",
    hasCount: false,
    hasFreq: false,
    tantouText: "専任カウンセラー",
    changeText: "記載を確認できず",
    meetText: "メッセージが中心で、必要に応じて対面のカウンセリング。オンライン面談も可",
    src: [{ label: "よくある質問", url: CFM_FAQ_URL }, { label: "料金", url: CFM_PRICE_URL }],
  },
  {
    slug: "niko-bridal",
    name: "nikoブライダル",
    tantou: "専任の記載なし",
    change: "記載なし",
    hasCount: false,
    hasFreq: true,
    tantouText: "少人数制。公式トップでは代表カウンセラーを紹介",
    changeText: "記載を確認できず",
    meetText: "面談の回数制限なし。LINE・電話・Zoomなど",
    src: [{ label: "公式サイト", url: NIKO_URL }],
  },
  {
    slug: "marriage-pro",
    name: "マリッジプロ",
    tantou: "専任の記載なし",
    change: "記載なし",
    hasCount: false,
    hasFreq: true,
    tantouText: "男女のカウンセラーがそれぞれの視点から助言",
    changeText: "記載を確認できず",
    meetText: "来店・オンラインの面談は制限なし。LINEは24時間365日対応",
    src: [{ label: "料金・サポート内容", url: PROPP_URL }, { label: "公式サイト", url: "https://prop-p.com/" }],
  },
  {
    slug: "mars-cafe",
    name: "マーズカフェ",
    tantou: "専任の記載なし",
    change: "記載なし",
    hasCount: false,
    hasFreq: false,
    tantouText: "担当制の記載を確認できず。カウンセラー紹介に掲載されているのは1名",
    changeText: "記載を確認できず",
    meetText: "電話・対面・オンラインで年中無休。返信は原則12時間以内",
    src: [{ label: "サービスの特徴", url: MARZ_URL }, { label: "カウンセラー紹介", url: "https://marzcafe.com/counselor/" }],
  },
  {
    slug: "nagareyama-otakanomori",
    name: "流山おおたかの森結婚相談所",
    tantou: "専任",
    change: "代表が一貫",
    hasCount: true,
    hasFreq: false,
    tantouText: "代表カウンセラーが入会から成婚まで担当。会員数は40名程度に制限",
    changeText: "担当者が途中で変わることはないと案内",
    meetText: "回数・頻度の記載を確認できず",
    src: [{ label: "よくある質問", url: NOTA_URL }],
  },
  {
    slug: "bellroad",
    name: "ベルロード縁結びサポート",
    tantou: "専任なし",
    change: "専任担当なし",
    hasCount: false,
    hasFreq: false,
    tantouText: "専任の担当仲人はつかない",
    changeText: "専任の担当を置いていないため対象外",
    meetText: "専用チャットまたはメール。活動中の相談は電話では受け付けていない",
    src: [{ label: "よくある質問", url: BELL_URL }],
  },
];

const TOTAL = agencyRows.length; // 18
const nSenin = agencyRows.filter((r) => r.tantou === "専任").length; // 12
const nChange = agencyRows.filter((r) => r.change === "案内あり").length; // 6
const nChangeNone = agencyRows.filter((r) => r.change === "記載なし").length; // 9
const nCount = agencyRows.filter((r) => r.hasCount).length; // 4
const nFreq = agencyRows.filter((r) => r.hasFreq).length; // 7

const TITLE = "IBJのカウンセラーの役割と担当変更の可否｜18社の担当制・面談回数・受け持ち人数と資格を公式情報で確認";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "IBJの相談所のカウンセラー（仲人）がしてくれること、担当を変えられるか、資格の有無を公式情報で確認しました。直営・加盟の18社のうち、担当変更の案内があるのは6社です。担当制、面談の回数、受け持ち人数の比較と、合わないときの手順もご説明します。",
  alternates: { canonical: "/knowledge/ibj-counselor/" },
};

const faqs = [
  {
    q: "IBJのカウンセラーは途中で変えられますか？",
    a: `相談所によって異なります。当サイトが${CHECKED}に確認した直営・加盟の${TOTAL}社では、担当変更の案内があるのは${nChange}社でした。Bridalチューリップとヒーローマリッジは、いつでも変更できるとしています。東京フォリパートナーは、必要と判断した場合に限り変更できるとしています。${nChangeNone}社は自社の扱いの記載を確認できなかったため、入会前にご確認ください。`,
  },
  {
    q: "カウンセラーを指名できますか？",
    a: "東京フォリパートナーは、11,000円（税込）で指名できると案内しています（受け持ち人数の都合で受けられない場合があります）。IBJメンバーズは、カウンセラーの指名を受け付けておらず、会員の状況や性格に合わせて相談所が組み合わせを決めるとしています。",
  },
  {
    q: "IBJのカウンセラーになるには資格が必要ですか？",
    a: "IBJは、加盟に必要な資格はなく、開業に国の許認可や免許も不要としています。ただし、加盟時には一定の審査があります。任意の資格として、日本ライフデザインカウンセラー協会（JLCA）の認定婚活カウンセラーがあります。",
  },
  {
    q: "カウンセラーはお見合いに同席してくれますか？",
    a: "IBJは、一部の相談所が立ち会いに対応していると案内しています。直営のIBJメンバーズは、基本的に同席しないとしています。同席を希望する場合は、入会前に対応の可否と、同席するカウンセラーのお茶代の負担をご確認ください。",
  },
  {
    q: "無料相談の担当者が、そのまま入会後の担当になりますか？",
    a: "相談所によって異なります。東京フォリパートナーは、初回の説明をしたカウンセラーが入会後も担当するとしています。一方、IBJメンバーズとサンマリエは、入会前に案内する「アドバイザー」と、入会後に活動を支える「カウンセラー」を分けています。",
  },
  {
    q: "IBJ直営と加盟店で、出会える相手に違いはありますか？",
    a: "加盟店のウェルスマは、直営店と加盟店では、アプローチできる会員、使用するシステム、活動の進め方が同じだと説明しています。違いが出やすいのは、担当の体制、相談の方法、料金です。",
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
    "IBJの相談所のカウンセラーの役割、担当制と担当変更の可否、面談の回数、受け持ち人数、資格と研修、直営店と加盟店の違いを、IBJ・JLCA・相談所の公式ページで確認して整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ibj-counselor/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "IBJのカウンセラー", item: "https://mu-su-bi-ba.com/knowledge/ibj-counselor/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const srcCls = "text-xs text-[#2C2C2C]/55";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeIbjCounselor() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "IBJのカウンセラー" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          IBJのカウンセラーの役割と担当変更の可否｜{TOTAL}社の担当制・面談回数・受け持ち人数と資格
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（同日にIBJ、認定機関、直営・加盟の相談所{TOTAL}社の公式ページで確認。件数は当サイトの集計）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />IBJのカウンセラーは活動全体を支える担当者で、変更の可否は相談所ごとに異なります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>役割</strong>：プロフィールの作成、お相手の紹介、お見合いの日程調整、返事の代行、交際中の相談、プロポーズの助言までを担当します。「仲人」「アドバイザー」など、呼び方は相談所によって異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>担当の変更</strong>：直営・加盟の{TOTAL}社のうち、公式ページに担当変更の案内があるのは<strong>{nChange}社</strong>です。{nChangeNone}社は、自社の扱いの記載を確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>担当制</strong>：専任の担当がつくと案内しているのは{TOTAL}社中{nSenin}社です。プランによって異なる相談所や、専任の担当を置かない相談所もあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>資格</strong>：カウンセラーとして開業するために<strong>必須の資格はありません</strong>。任意の資格に「認定婚活カウンセラー」があり、IBJメンバーズは取得率を94.8％と公表しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>カウンセラーがしてくれることと、会員が行うこと</h2>
          <div className={bodyCls}>
            <p>
              IBJは、婚活カウンセラーを、会員と二人三脚で出会い・交際・成婚を目指す専任のパートナーと説明しています。公式ページに記載された役割と、会員側の決まりを、活動の段階ごとに整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={`${th} min-w-[120px]`}>段階</th>
                    <th className={th}>カウンセラーの主な役割</th>
                    <th className={th}>会員が行うこと</th>
                  </tr>
                </thead>
                <tbody>
                  {stageRows.map((r) => (
                    <tr key={r.stage} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><strong>{r.stage}</strong></td>
                      <td className={cell}>{r.counselor}</td>
                      <td className={cell}>{r.member}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              お見合いへの立ち会いは、一部の相談所だけが対応しています。また、IBJは、ご自身の希望条件に合う方と出会える確証はできないとしており、結婚相手を保証する役割ではありません。返事の期限は<Link href="/knowledge/omiai-kekka/" className={linkCls}>お見合いの結果はいつ？</Link>、交際を終えるときの伝え方は<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>のページで詳しくご説明しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_SUPPORT_URL} {...ext}>IBJ「婚活カウンセラーのサポート」</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>（いずれも{CHECKED}確認）。段階の分け方は当サイトの整理です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>直営・加盟{TOTAL}社の担当制、担当変更、面談の比較</h2>
          <div className={bodyCls}>
            <p>
              当サイトのレビュー対象24社のうち、IBJの直営またはIBJ加盟を公式ページなどで確認できた{TOTAL}社を対象に、担当の体制、担当変更の案内、面談と連絡の方法を確認しました。naco-do、スマリッジ、エン婚活エージェント、ムスベル、パートナーエージェント、FIOREの6社は集計に含めていません。担当変更の案内がある社から順に掲載しており、順位ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={`${th} min-w-[150px]`}>相談所</th>
                    <th className={`${th} min-w-[220px]`}>担当の体制</th>
                    <th className={`${th} min-w-[220px]`}>担当の変更</th>
                    <th className={`${th} min-w-[240px]`}>面談・連絡の方法</th>
                    <th className={`${th} min-w-[140px]`}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {agencyRows.map((r) => (
                    <tr key={r.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={`/review/${r.slug}/`} className={linkCls}>{r.name}</Link></td>
                      <td className={cell}>{r.tantouText}</td>
                      <td className={cell}>{r.changeText}</td>
                      <td className={cell}>{r.meetText}</td>
                      <td className="px-4 py-3 text-xs text-[#2C2C2C]/60">
                        {r.src.map((s) => (
                          <span key={s.url} className="block"><a href={s.url} {...ext}>{s.label}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>集計の結果は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>担当の変更</strong>：案内があるのは{nChange}社です。このうち「いつでも」変更できると明記しているのは、Bridalチューリップとヒーローマリッジの2社です。</li>
              <li><strong>受け持ち人数</strong>：目安を公表しているのは{nCount}社で、約30名から約60人までの幅があります。流山おおたかの森結婚相談所は、代表1名で担当する会員数の目安です。</li>
              <li><strong>面談の回数・頻度</strong>：{nFreq}社が記載しています。「制限なし」とする相談所と、プランごとに回数を決めている相談所に分かれます。</li>
            </ul>
            <p>
              IBJの公式ブログは「専任制」を採用していると説明していますが、別の公式ページでは「多くの場合」としています。実際に、ベルロード縁結びサポートと、2026年12月1日以降に入会したリングベルのベーシックプランの会員には、専任の担当がつきません。「IBJ加盟」という表示だけで判断せず、ご自身のプランに担当がつくかをご確認ください。
            </p>
            <p className={srcCls}>
              出典：表の「出典」欄の各公式ページ、<a href={IBJ_SUPPORT_URL} {...ext}>IBJ「婚活カウンセラーのサポート」</a>、<a href={IBJ_COUNSELOR_BLOG_URL} {...ext}>IBJ公式ブログのカウンセラーと無料相談の記事</a>（いずれも{CHECKED}確認）。「確認できず」は当サイトが見つけられなかったという意味で、制度がないことを示すものではありません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>担当が合わないと感じたときの手順</h2>
          <div className={bodyCls}>
            <p>IBJの公式ブログ（2019年4月投稿、2024年5月更新）は、合わない理由を具体的に洗い出してカウンセラーに相談し、改善されない場合は変更してもらう方法を案内しています。各社の案内と合わせると、次の順に進める方法が考えられます。</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>理由を書き出す</strong>：返信の早さ、紹介の内容、助言の仕方など、改善してほしい点を具体的にします。</li>
              <li><strong>担当者に伝える</strong>：面談の頻度や連絡の方法を変えることで、解決できる場合があります。</li>
              <li><strong>担当者以外の窓口に相談する</strong>：エクセレンス青山とサンマリエは、カスタマーサポートの窓口を設けています。ヒーローマリッジは、事務局が変更に対応するとしています。</li>
              <li><strong>担当の変更を申し出る</strong>：希望する進め方もあわせて伝えると、相談所が次の担当を決めやすくなります。</li>
              <li><strong>解約や乗り換えを検討する</strong>：代表1名の相談所など、担当を変えられない場合の選択肢です。交際中やお見合いの成立後は、退会の時期も含めて確認します。</li>
            </ol>
            <p>
              乗り換える場合は、入会金などの初期費用が改めてかかり、プロフィールや写真の準備も必要になります。中途解約はいつでも可能で、費用の上限は法律で定められています。詳しくは<Link href="/knowledge/kaiyaku/" className={linkCls}>結婚相談所の解約・返金</Link>、乗り換えの判断は<Link href="/knowledge/norikae/" className={linkCls}>結婚相談所の乗り換えガイド</Link>をご覧ください。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_HEIYOU_URL} {...ext}>IBJ公式ブログ「結婚相談所は併用できる？」</a>〈担当カウンセラーを変更してもらう〉、<a href={EXC_TOP_URL} {...ext}>エクセレンス青山</a>、<a href={SUN_QA_URL} {...ext}>サンマリエ「よくある質問」</a>、<a href={HERO_ADVISER_URL} {...ext}>ヒーローマリッジ「担当アドバイザーについて」</a>（いずれも{CHECKED}確認）。手順のまとめ方は当サイトの整理です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>カウンセラーの資格と研修</h2>
          <div className={bodyCls}>
            <p>
              IBJは、加盟に必要な資格はなく、開業に国の許認可や免許も不要としています。そのため、経験や資格の有無はカウンセラーによって異なります。資格の有無を確かめたい場合は、次の「認定婚活カウンセラー」が目安の一つになります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={`${th} min-w-[130px]`}>項目</th>
                    <th className={th}>初級</th>
                    <th className={th}>中級</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>受験の条件</strong></td><td className={cell}>JLCAの認定教育機関の指定講座を修了</td><td className={cell}>初級の認定者で、指定講座を修了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>試験</strong></td><td className={cell}>オンライン。選択式・短答式の全50問で、100点満点中80点以上が合格</td><td className={cell}>オンライン。選択式・短答式に記述式が加わり、それぞれに合格基準がある</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>受験料（税込）</strong></td><td className={cell}>7,700円</td><td className={cell}>11,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>一覧の掲載件数</strong></td><td className={cell}>1,711件</td><td className={cell}>548件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              この資格は、NPO法人の日本ライフデザインカウンセラー協会（JLCA）が認定する民間の資格です。上級は準備中です。掲載件数は、JLCAの認定者一覧の登録番号を当サイトが級ごとに数えたもので、重複する番号は1件としています。IBJに加盟していない相談所の方も含まれる可能性があり、IBJのカウンセラーの取得者数ではありません。JLCAの認定教育機関の一覧に掲載されているのは、株式会社IBJの1件です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>IBJメンバーズ</strong>：認定婚活カウンセラーの資格取得率を94.8％と公表しています。集計の時点と人数の記載はありません。</li>
              <li><strong>ツヴァイ</strong>：料金ページで、カウンセラーを「JLCA認定婚活カウンセラー」と紹介しています。</li>
              <li><strong>サンマリエ</strong>：全国のカウンセラーを対象に、全30項目を確認する約半年間の研修を行っているとしています。</li>
              <li><strong>IBJの加盟相談所向け研修</strong>：2025年10月～2026年9月の1年間に415回、延べ35,201名が参加したと公表しています。受講の義務や相談所ごとの参加状況は、オリエンテーションが必修であることを除き、確認できませんでした。</li>
            </ul>
            <p className={srcCls}>
              出典：<a href={IBJ_KAISETU_FAQ_URL} {...ext}>IBJ「結婚相談所開業のよくある質問」</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「加盟の開業実績データ」</a>（研修の回数と集計期間）、<a href={IBJ_KAMEI_FLOW_URL} {...ext}>IBJ「独立開業・起業前のサポート」</a>、<a href={IBJ_QUALITY_URL} {...ext}>IBJ「信頼と安心へのこだわり」</a>、JLCA<a href={JLCA_URL} {...ext}>「認定婚活カウンセラー」</a>・<a href={JLCA_BEGINNER_URL} {...ext}>「初級」</a>・<a href={JLCA_INTERMEDIATE_URL} {...ext}>「中級」</a>・<a href={JLCA_CURRICULUM_URL} {...ext}>「カリキュラム」</a>・<a href={JLCA_LIST_URL} {...ext}>「認定者一覧」</a>、<a href={MEMBERS_SERVICE_URL} {...ext}>IBJメンバーズ「サービス案内」</a>、<a href={ZWEI_PRICE_URL} {...ext}>ツヴァイ「料金」</a>、<a href={SUN_STAFF_URL} {...ext}>サンマリエ「婚活カウンセラー紹介」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>直営のIBJメンバーズと加盟店の違い</h2>
          <div className={bodyCls}>
            <p>
              IBJの加盟相談所は4,910社、登録会員は111,442名です（2026年11月）。株式会社IBJが直営の結婚相談所として運営しているのは、IBJメンバーズ、サンマリエ、ツヴァイの3ブランドです。そのほかの相談所は、それぞれの事業者が運営しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={`${th} min-w-[130px]`}>項目</th>
                    <th className={th}>IBJメンバーズ（直営）</th>
                    <th className={th}>加盟店</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>担当の決まり方</strong></td><td className={cell}>相談所が状況や性格に合わせて決める。指名は不可</td><td className={cell}>相談所ごとに異なる。代表が全員を担当する例や、有料で指名できる例がある</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>入会前後の担当</strong></td><td className={cell}>入会前はアドバイザー、入会後はカウンセラーが担当</td><td className={cell}>東京フォリパートナーのように、初回の説明から同じ担当が続く例がある</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>受け持ち人数</strong></td><td className={cell}>1人あたり約60人</td><td className={cell}>公表している例では、30名程度、30人～50人程度、会員数40名程度</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>資格・研修</strong></td><td className={cell}>認定婚活カウンセラーの取得率94.8％。独自の研修と定期的な社内テスト</td><td className={cell}>加盟に資格は不要。加盟後のオリエンテーションは必修</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>お相手の範囲</strong></td><td className={cell} colSpan={2}>加盟店のウェルスマは、直営店と加盟店で、アプローチできる会員・システム・活動の進め方は同じと説明</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              料金や口コミは<Link href="/review/ibj-members/" className={linkCls}>IBJメンバーズの評判・料金</Link>、連盟の仕組みは<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>のページをご覧ください。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_KAISETU_URL} {...ext}>IBJ「結婚相談所の開業・独立・起業」</a>、<a href={YUHO_URL} {...ext}>株式会社IBJ 有価証券報告書（第20期）</a>〈直営店事業〉、IBJメンバーズ<a href={MEMBERS_INTRO_URL} {...ext}>「カウンセラーの紹介」</a>・<a href={MEMBERS_PRICE_URL} {...ext}>「料金・費用」</a>・<a href={MEMBERS_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={MEMBERS_SERVICE_URL} {...ext}>「サービス案内」</a>、<a href={WEALSMA_FAQ_URL} {...ext}>ウェルスマ「よくあるご質問」</a>、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>無料相談で確認したいこと</h2>
          <div className={bodyCls}>
            <p>
              IBJは、相性を見極める点として、サポートのタイプが合っているか、同性または年代が近いか、同じ年代や婚歴の会員の成婚実績があるかの3つを挙げています。公式ブログでは、1人のカウンセラーが担当する会員数の確認もすすめています。当サイトでは、次の点もあわせて確認することをおすすめしています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>無料相談の担当者が、入会後も担当になるか</li>
              <li>希望するプランに、専任の担当がつくか</li>
              <li>担当者が現在受け持っている会員は何人か</li>
              <li>担当の変更ができるか。申し出る窓口、費用、交際中の引き継ぎはどうなるか</li>
              <li>面談の回数と、LINEや電話で相談できる時間帯、返信の目安</li>
              <li>担当者が退職・休職した場合や、代表1名の相談所で対応できない期間の扱い</li>
            </ul>
            <p>
              相談所を決めていない場合は、IBJの専任スタッフから相談所の紹介を無料で受ける方法もあります。紹介された担当者と相性が合わないと感じた場合は、別のカウンセラーを紹介するとしています。相談所の種類による違いは<Link href="/knowledge/how-to-choose/" className={linkCls}>結婚相談所の選び方</Link>でご説明しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_GUIDE_URL} {...ext}>IBJ「結婚相談所を紹介してもらう」</a>、<a href={IBJ_COUNSELOR_BLOG_URL} {...ext}>IBJ公式ブログのカウンセラーと無料相談の記事</a>（いずれも{CHECKED}確認）。確認項目は当サイトの整理です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>IBJのカウンセラーになりたい方へ</h2>
          <div className={bodyCls}>
            <p>
              IBJに加盟して相談所を開業する方法と、相談所に就職する方法があります。IBJは、開業した方の96.9％（2023年実績）が未経験からの開始だったとしています。加盟金は、個人が200万円（税抜）、法人が400万円から（税抜。従業員30名未満の法人は250万円）で、加盟時には審査があります。収益の仕組みは<Link href="/knowledge/moukaru/" className={linkCls}>結婚相談所は儲かるのか</Link>のページで、決算と統計をもとに整理しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_KAISETU_FAQ_URL} {...ext}>IBJ「結婚相談所開業のよくある質問」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJ全体のカウンセラーの人数。公表されている加盟相談所数は、カウンセラーの人数とは異なります</li>
              <li>担当の変更について、IBJが加盟相談所に共通のルールを定めているか</li>
              <li>担当の変更にかかる費用、回数の上限、交際中の引き継ぎの方法</li>
              <li>IBJの相談所全体での、認定婚活カウンセラーの取得者数と割合</li>
              <li>表で「確認できず」とした項目の、会員規約や契約書面での扱い</li>
            </ul>
            <p>会員向けの資料や契約書面で定められている可能性があります。ご契約の前に、相談所の担当者にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ibj-kameiten/" className={pill}>IBJ加盟店の選び方</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィールに載る項目</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/norikae/" className={pill}>結婚相談所の乗り換えガイド</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約・返金</Link>
            <Link href="/knowledge/kakemochi/" className={pill}>結婚相談所の掛け持ち</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/review/ibj-members/" className={pill}>IBJメンバーズの評判・料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>よくある質問</h2>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { feeOf, yen } from "@/data/fees";

// 「成婚退会後 破談」。成婚退会後に破談となった場合の成婚料の返金、再入会の条件と費用、慰謝料の一般的な考え方、相談先。
// すべて 2026-12-17 に当サイトが直接取得して確認。原本は /tmp/kw1217e-mu/seikon-hadan/src/。集計の元の行は agencies24.csv・cost6m.csv。
//
// ■ 24社の確認（rows）：当サイトのレビュー対象24社（data/fees.ts と同じ）。確認したページは各行の docs。
// ・flags：refund＝破談・破局後の成婚料の返金に言及／own＝自社の再入会の可否・費用・条件を記載／hadan＝そのうち成婚退会後・破談後の再入会に言及／
//   limit＝再入会の優遇の期限を記載／case＝再入会の例だけを紹介／consult＝成婚退会後の相談を案内／life＝新生活の特典・紹介／none＝いずれも確認できず
// ・title・本文の社数は flags から計算。社名を直書きしている箇所は、行を変えたら直す。
// ・エン婚活エージェントは公式サイトが 12-17 にメンテナンス表示（503）のため、Wayback Machine の 2026-11-17 保存版で確認。
// ・スマリッジはサービス一時停止中。利用規約のみ確認。naco-do・Code For Marriage の規約は JavaScript 描画のため headless で取得。
// ・naco-do の利用規約第15条7項：成婚お祝い金の返還を請求する場合として、申告内容の虚偽、架空の成婚などを規定。破談の場合の記載はない。
//
// ■ 連盟・レビュー対象外の相談所（others）：「成婚退会後 破談 再入会」などの検索で見つかった公式ページ。網羅的な調査ではないため24社の集計に含めない。
// ・NNR 手引き（男性用・女性用、202604 版）https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf
// ■ 費用の試算（costs）：初期費用＋月会費×6か月＋成婚料。金額は各社公式の料金ページ（n-otakanomori.com/price/、zwei.com/price/・/price/reentry/、wealsma.com/plan-2/）。
//
// ■ 法令：e-Gov 法令 API v2（129AC0000000089、revision 20260624_508AC0000000045）民法第166条・415条・709条・710条・724条・739条
// ■ 裁判例（裁判所サイト）：最一小判 昭38.9.5 昭和37(オ)1200（hanrei/54939）／大阪高判 昭38.3.26 昭和36(ネ)1042（hanrei/22583）／最二小判 昭39.9.4 昭和38(オ)1124（hanrei/53846）
// ■ 司法統計：令和7年 司法統計年報 3 家事編 第4表（家事調停事件の受理、既済、未済手続別事件別件数 全家庭裁判所）「新受・総数」の列。
//   婚姻外の男女間の事件145・離婚その他男女関係解消に基づく慰謝料390。https://www.courts.go.jp/saikosai/vc-files/saikosai/toukei/toukei-pdf-16677.pdf
// ■ 法テラス「婚約とは何ですか。」rikon-kosai-003・「婚約を解消する場合には、相手方に賠償をしなければなりませんか。」rikon-kosai-004、消費者庁「消費者ホットライン」

const CHECKED = "2026年12月17日";
const NNR_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const ONET_COLUMN_URL = "https://onet.co.jp/marriage_column/3236/";
const PA_COLUMN_URL = "https://www.p-a.jp/word/2019-01-26.html";
const HOU_KONYAKU_URL = "https://www.houterasu.or.jp/site/faq/rikon-kosai-003.html";
const HOU_KAISHO_URL = "https://www.houterasu.or.jp/site/faq/rikon-kosai-004.html";
const HOU_SOUDAN_URL = "https://www.houterasu.or.jp/site/soudan-tatekae/";
const CAA_188_URL = "https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const SHIHOU_URL = "https://www.courts.go.jp/saikosai/vc-files/saikosai/toukei/toukei-pdf-16677.pdf";
const CRECIOUS_URL = "https://crecious.com/campaign";

type Row = {
  slug: string;
  refund: string;
  reentry: string;
  support: string;
  flags: string[];
  docs: { label: string; url: string }[];
};

const rows: Row[] = [
  {"slug": "nagareyama-otakanomori", "refund": "", "reentry": "成婚退会後1年以内に破談になった場合は、月会費（9,900円）のみで再入会できる。その後の成婚料は通常の半額（110,000円）", "support": "成婚退会後も1年間は無料で相談できる", "flags": ["own", "hadan", "limit", "consult"], "docs": [{"label": "料金・サービス内容", "url": "https://n-otakanomori.com/price/"}, {"label": "よくある質問", "url": "https://n-otakanomori.com/faq/"}]},
  {"slug": "excellence-aoyama", "refund": "", "reentry": "成婚退会後の再入会について、「ほぼ半額に近いお値段、または半額」で登録できる再入会コースがあると説明（2023年4月のブログ。料金ページには案内なし）", "support": "", "flags": ["own", "hadan"], "docs": [{"label": "公式ブログ", "url": "https://www.excellence-aoyama.jp/blog/re-enrollment.html"}, {"label": "料金プラン", "url": "https://www.excellence-aoyama.jp/price.html"}]},
  {"slug": "wellsma", "refund": "支払った成婚料は、原則として返金されないと説明（公式コラム）", "reentry": "再入会は可能で、新規入会扱い。必要書類は再提出。公式コラムでは一般的な説明として、破談による再入会でも入会金が再度必要と記載", "support": "新居・家計管理など新生活の準備を支援", "flags": ["refund", "own", "hadan", "life"], "docs": [{"label": "よくある質問", "url": "https://www.wealsma.com/faq/"}, {"label": "成婚料と破談の解説", "url": "https://www.wealsma.com/basic/14572/"}, {"label": "退会の解説", "url": "https://www.wealsma.com/basic/5062/"}]},
  {"slug": "zwei", "refund": "", "reentry": "再入会割：入会料金118,800円が59,400円（50%OFF）、月会費15,950円。一度退会した方が対象で、破談に限定した記載や期限の記載はなし。写真・独身証明などは再提出", "support": "", "flags": ["own"], "docs": [{"label": "再入会割", "url": "https://www.zwei.com/price/reentry/"}, {"label": "よくあるご質問", "url": "https://www.zwei.com/qa/"}]},
  {"slug": "en-konkatsu", "refund": "", "reentry": "再入会は可能。登録料が再度かかり、各種証明書も再提出（破談に限定した記載はなし）", "support": "", "flags": ["own"], "docs": [{"label": "よくあるご質問 Q20（2026年11月17日の保存版）", "url": "https://web.archive.org/web/20261117185129/https://en-konkatsu.com/faq/"}]},
  {"slug": "seven", "refund": "一度成婚退会すると、破談になっても成婚料は返金されないと説明（2021年の公式コラム）", "reentry": "別れた後に再度入会する方もいると紹介。費用・条件の記載はなし", "support": "", "flags": ["refund", "case"], "docs": [{"label": "料金の解説", "url": "https://seven-007.net/column/%E7%B5%90%E5%A9%9A%E7%9B%B8%E8%AB%87%E6%89%80%E3%81%AE%E6%96%99%E9%87%91%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/"}, {"label": "スタッフブログ", "url": "https://seven-007.net/blog/1945/"}]},
  {"slug": "ringbell", "refund": "成婚退会後に破局しても、成婚料は原則として返金されないと説明（公式コラム）", "reentry": "", "support": "結婚指輪・住まい探しの特典", "flags": ["refund", "life"], "docs": [{"label": "成婚料の解説", "url": "https://ringbell-marriage.com/column/konkatsu_column/39"}, {"label": "利用規約", "url": "https://ringbell-marriage.com/terms"}, {"label": "成婚後のサポート", "url": "https://ringbell-marriage.com/after-support"}]},
  {"slug": "mars-cafe", "refund": "退会後に破局や婚約解消に至っても、通常は返金されない場合がほとんどと説明（公式ブログ）", "reentry": "", "support": "", "flags": ["refund"], "docs": [{"label": "成婚料の解説", "url": "https://marzcafe.com/blog/kekkonsoudanzyo-seikonryoutoha/"}, {"label": "料金", "url": "https://marzcafe.com/price/"}]},
  {"slug": "folli-partner", "refund": "", "reentry": "他社で成婚退会後に破談となり、入会した方の例を紹介。費用・条件の記載はなし", "support": "", "flags": ["case"], "docs": [{"label": "成婚退会後の破談の解説", "url": "https://folli.jp/matchmaking/14946/"}, {"label": "よくある質問", "url": "https://folli.jp/faq/"}]},
  {"slug": "partner-agent", "refund": "", "reentry": "", "support": "成婚退会後12か月間、結婚までのフォローと新生活に向けたサポートを無料で提供", "flags": ["consult"], "docs": [{"label": "ご入会後のプロセス", "url": "https://www.p-a.jp/service/flow/"}, {"label": "コースと料金", "url": "https://www.p-a.jp/guide/course/"}, {"label": "特定商取引法の表記", "url": "https://www.p-a.jp/policy/rule/"}]},
  {"slug": "sunmarie", "refund": "", "reentry": "", "support": "成婚退会後も相談無料", "flags": ["consult"], "docs": [{"label": "料金", "url": "https://www.sunmarie.co.jp/price/"}, {"label": "婚約破棄の解説", "url": "https://www.sunmarie.co.jp/blog/konkatsu-blog-190805-1/"}]},
  {"slug": "marriage-pro", "refund": "", "reentry": "", "support": "成婚後のことまで相談可能と案内（期間の記載はなし）", "flags": ["consult"], "docs": [{"label": "公式トップ", "url": "https://prop-p.com/"}, {"label": "料金", "url": "https://prop-p.com/price/"}]},
  {"slug": "niko-bridal", "refund": "", "reentry": "", "support": "成婚後のサポートの紹介がある", "flags": ["life"], "docs": [{"label": "料金", "url": "https://www.niko-bridal.jp/plan"}, {"label": "よくあるご質問", "url": "https://www.niko-bridal.jp/faq"}]},
  {"slug": "onet", "refund": "", "reentry": "", "support": "指輪・結婚式場・引越しなどの割引特典", "flags": ["life"], "docs": [{"label": "料金・プラン", "url": "https://onet.co.jp/service/entry/"}, {"label": "よくあるご質問", "url": "https://onet.co.jp/service/qa/"}]},
  {"slug": "naco-do", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "利用規約", "url": "https://naco-do.com/tos"}]},
  {"slug": "ibj-members", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "よくあるご質問", "url": "https://www.loungemembers.com/faq"}, {"label": "料金", "url": "https://www.loungemembers.com/price"}]},
  {"slug": "musbell", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "よくあるご質問", "url": "https://www.musbell.co.jp/faq/"}, {"label": "料金", "url": "https://www.musbell.co.jp/price/"}]},
  {"slug": "fiore", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "よくある質問", "url": "https://www.total-marriage.com/faq/"}, {"label": "料金", "url": "https://www.total-marriage.com/pricing/"}]},
  {"slug": "bellroad", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "よくあるご質問", "url": "https://online.bell-road.com/sitsu/"}, {"label": "料金", "url": "https://online.bell-road.com/plan/"}]},
  {"slug": "hero-marriage", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "特定商取引法の表示", "url": "https://heromarriage.jp/help-tradelaw/"}, {"label": "よくある質問", "url": "https://heromarriage.jp/faq/"}]},
  {"slug": "pitto", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "特定商取引法の表示", "url": "https://pi-enmusubi.pipjapan.co.jp/terms"}, {"label": "よくあるご質問", "url": "https://pi-enmusubi.pipjapan.co.jp/faq"}]},
  {"slug": "code-for-marriage", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "よくある質問", "url": "https://cf-m.jp/faq"}, {"label": "料金", "url": "https://cf-m.jp/price"}]},
  {"slug": "bridal-tulip", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "料金プラン", "url": "https://bridal-tulip.info/BasicPlan.htm"}]},
  {"slug": "smartread", "refund": "", "reentry": "", "support": "", "flags": ["none"], "docs": [{"label": "利用規約", "url": "https://s-marriage.jp/userpolicy/"}]},
];

const total = rows.length;
const has = (k: string) => rows.filter((r) => r.flags.includes(k));
const names = (k: string) => has(k).map((r) => feeOf(r.slug).name).join("・");
const listed = rows.filter((r) => !r.flags.includes("none"));
const noneRows = has("none");
const NONE = "記載を確認できず";

const summary = [
  { label: "破談になった場合に成婚料を返金すると明記", n: 0, who: "なし" },
  { label: "破談・破局の後も成婚料は返金されない旨を説明", n: has("refund").length, who: names("refund") },
  { label: "自社への再入会の可否・費用・条件を記載", n: has("own").length, who: names("own") },
  { label: "上のうち、成婚退会後や破談後の再入会に言及", n: has("hadan").length, who: names("hadan") },
  { label: "上のうち、優遇の期限を記載", n: has("limit").length, who: `${names("limit")}（1年以内）` },
  { label: "成婚退会後も相談できると案内", n: has("consult").length, who: names("consult") },
];

// 24社の集計に含めない連盟・相談所
const others = [
  { name: "NNR（日本仲人連盟）", refund: "入籍に至らなかった場合でも「ご成婚料の返金は基本的にいたしかねます」", reentry: NONE, doc: "お見合い・交際～ご成婚までの手引き", url: NNR_URL },
  { name: "キャンマリアージュ", refund: "破談になった場合でも返金されないと説明", reentry: "特例として再入会プランを用意。金額の記載はなし", doc: "公式ブログ", url: "https://www.kekkon-canmariage.com/blog/20260514-395/" },
  { name: "ラポールアンカー", refund: "基本的に戻らないと説明", reentry: "再入会時の入会金・成婚料は、正規の料金（満額）を受け取っていないと説明。金額の記載はなし", doc: "公式ブログ", url: "https://www.rapport-anchor.jp/topics/?news_diary=after" },
  { name: "クレシャス", refund: "記載を確認できず", reentry: "他社で成婚退会後に破談となった方が対象。成婚料を支払っていた場合は成婚料無料・登録料半額、成婚料無料だった場合は登録料無料（書類の提示が必要、対象外のコースあり）", doc: "割引特典一覧", url: CRECIOUS_URL },
  { name: "エンハピネス", refund: "成婚料についての記載は確認できず", reentry: "再入会でも入会金33,000円・登録料33,000円などが必要", doc: "料金表", url: "https://enhappiness.com/%E6%96%99%E9%87%91%E8%A1%A8/" },
  { name: "婚活サポートなら", refund: "記載を確認できず", reentry: "成婚退会後に破談になった場合も、特別プランで活動できるようにすると案内。金額の記載はなし", doc: "IBJ公式サイトの紹介ページ", url: "https://www.ibjapan.com/area/nara/90216/" },
];

const MONTHS = 6;
const costs = [
  {"name": "流山おおたかの森の相談所（破談後1年以内）", "initNew": 165000, "initRe": 0, "monthly": 9900, "seikonNew": 220000, "seikonRe": 110000},
  {"name": "ツヴァイ（再入会割・ご紹介プラン）", "initNew": 118800, "initRe": 59400, "monthly": 15950, "seikonNew": 0, "seikonRe": 0},
  {"name": "ウェルスマ（マイペースプラン）", "initNew": 19800, "initRe": 19800, "monthly": 9800, "seikonNew": 109800, "seikonRe": 109800},
].map((c) => {
  const totalNew = c.initNew + c.monthly * MONTHS + c.seikonNew;
  const totalRe = c.initRe + c.monthly * MONTHS + c.seikonRe;
  return { ...c, totalNew, totalRe, diff: totalNew - totalRe };
});

const cases = [
  {
    court: "最高裁判所 昭和38年9月5日判決",
    no: "昭和37年(オ)第1200号",
    gist: "真実夫婦として共同生活を営む意思で婚姻を約束し、長期にわたり関係を継続していたなどの事情のもとで、正当な理由なく破棄したときは、結納や同棲がなく、両親兄弟に打ち明けていなくても、相手方は慰謝料を請求できる",
    url: "https://www.courts.go.jp/hanrei/54939/detail2/index.html",
  },
  {
    court: "大阪高等裁判所 昭和38年3月26日判決",
    no: "昭和36年(ネ)第1042号",
    gist: "婚姻予約の当事者とその親が加担し合い、相手に婚姻を断念せざるを得なくさせて破綻させた場合、正当の事由がないときは、共同不法行為として連帯して損害賠償の責任を負う",
    url: "https://www.courts.go.jp/hanrei/22583/detail3/index.html",
  },
  {
    court: "最高裁判所 昭和39年9月4日判決",
    no: "昭和38年(オ)第1124号",
    gist: "挙式後8か月余り夫婦生活を続け、婚姻届も出していた場合は、その後に協議離婚しても結納を返還する義務はない（入籍前の破談について判断したものではない）",
    url: "https://www.courts.go.jp/hanrei/53846/detail2/index.html",
  },
];

const laws = [
  { art: "民法 第415条", gist: "債務の本旨に従った履行をしないときなどは、生じた損害の賠償を請求できる。債務者の責めに帰することができない事由による場合は除く" },
  { art: "民法 第709条・第710条", gist: "故意または過失で他人の権利や法律上保護される利益を侵害した者は、損害を賠償する責任を負う。財産以外の損害（精神的な損害など）も対象になる" },
  { art: "民法 第166条第1項", gist: "債権は、権利を行使できることを知った時から5年、または権利を行使できる時から10年行使しないときは、時効で消滅する" },
  { art: "民法 第724条", gist: "不法行為による損害賠償請求権は、損害と加害者を知った時から3年、または不法行為の時から20年行使しないときは、時効で消滅する" },
  { art: "民法 第739条第1項", gist: "婚姻は、戸籍法の定めるところにより届け出ることで効力を生じる。成婚退会だけでは法律上の婚姻にあたらない" },
];

const TITLE = `成婚退会後に破談したら成婚料は返金される？返金の明記は${total}社中0社、再入会の費用と慰謝料の考え方`;
const DESCRIPTION = `成婚退会後に破談となった場合、成婚料を返金すると明記した相談所は、当サイトが確認した${total}社では0社でした。自社への再入会の条件や費用を記載した${has("own").length}社の比較、6か月の費用の試算、慰謝料の一般的な考え方、相談先をまとめています。`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/seikon-hadan/" },
};

const faqs = [
  {
    q: "成婚退会後に破談になったら、成婚料は返金されますか？",
    a: `契約の内容によりますが、当サイトが${CHECKED}に公式ページを確認した${total}社の中に、破談の場合に返金すると明記した社はありませんでした。${names("refund")}の${has("refund").length}社は、公式のコラムやブログで、返金されない、または通常は返金されない旨を説明しています。NNR（日本仲人連盟）の会員向け手引きにも、入籍に至らなかった場合の返金は基本的にできないと記載があります。まずは契約書面の成婚料の条項をご確認ください。`,
  },
  {
    q: "破談になった後、同じ結婚相談所に再入会できますか？",
    a: "再入会できる相談所があります。流山おおたかの森の相談所は、成婚退会後1年以内の破談であれば月会費9,900円のみで再入会でき、その後の成婚料は半額の110,000円と記載しています。ツヴァイは再入会割で入会料金が59,400円になります。一方、ウェルスマは新規入会扱い、エン婚活エージェントは登録料が再度かかると案内しています。優遇に期限がある場合もあるため、早めに担当者へご確認ください。",
  },
  {
    q: "成婚退会後に婚約を破棄されました。相手に慰謝料を請求できますか？",
    a: "法テラスは、正当な理由なく婚約を破棄すると損害賠償責任を負うことがあると説明しています。請求できるかどうかは、婚約が成立していたか、解消に正当な理由があるかなど、個別の事情で異なります。成婚退会の書類、やり取りの記録、支出の領収書などを保管したうえで、弁護士や法テラスにご相談ください。",
  },
  {
    q: "自分から破談にした場合、慰謝料を請求されますか？",
    a: "正当な理由がない場合は、慰謝料などの損害を賠償する必要があると法テラスは説明しています。正当な理由の例としては、相手が給料の金額や借金など、生活の重要な部分について無視できないうそをついていた場合が挙げられています。請求を受けたときは、その場で支払いを約束せず、弁護士等にご相談ください。",
  },
  {
    q: "成婚退会後に破談になる割合はどれくらいですか？",
    a: "成婚退会後に破談となった割合の公的統計や、業界全体の公表値は確認できませんでした。インターネット上には複数の数字がありますが、調査の対象や方法を確認できないため、当サイトでは掲載していません。",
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
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/seikon-hadan/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "成婚退会後の破談", item: "https://mu-su-bi-ba.com/knowledge/seikon-hadan/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const cell = "px-4 py-3 text-[#2C2C2C]/75 text-xs leading-relaxed whitespace-normal";
const num = "px-4 py-3 text-[#2C2C2C]/75 whitespace-nowrap";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed min-w-0";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const tr = "border-t border-[#E5DCCF] align-top";

export default function KnowledgeSeikonHadan() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "成婚退会後の破談" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          成婚退会後に破談になった場合の成婚料・再入会・慰謝料｜{total}社の公式記載を確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（各社の記載は公式サイト、法律と裁判例はe-Gov法令検索・裁判所・法テラスで同日に確認。社数の集計と費用の試算は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />成婚料の返金は見込みにくく、再入会の費用は相談所によって大きく異なります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚料</strong>：確認した{total}社に、破談の場合に返金すると明記した社は<strong>ありませんでした</strong>。{has("refund").length}社は、公式コラムなどで返金されない旨を説明しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>活動の再開</strong>：自社への再入会の条件を記載しているのは<strong>{has("own").length}社</strong>です。流山おおたかの森の相談所は、成婚退会後1年以内の破談なら月会費9,900円のみで再入会できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>慰謝料</strong>：正当な理由のない婚約破棄は、損害賠償責任が生じることがあります。請求できるか、請求を受けるかは個別の事情で異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相談先</strong>：相談所との契約は消費者ホットライン188、相手との問題は法テラス（0570-078374）や弁護士です。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>破談後の成婚料と再入会に関する{total}社の記載</h2>
          <div className={bodyCls}>
            <p>
              当サイトがレビューしている{total}社について、料金ページ・よくある質問・利用規約・特定商取引法の表示と公式コラムを確認しました。破談後の扱いに関する記載を項目ごとに数えた結果は次のとおりです（1社が複数の項目にあてはまる場合があります）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>公式ページの記載</th><th className={th}>社数</th><th className={th}>該当する社</th></tr></thead>
                <tbody>
                  {summary.map((s) => (
                    <tr key={s.label} className={tr}>
                      <td className={cell}>{s.label}</td>
                      <td className={num}>{s.n}社</td>
                      <td className={cell}>{s.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              返金されない旨の説明は、いずれも公式のコラムやブログに掲載されたもので、業界の一般的な扱いとしての説明を含みます。実際の扱いは契約書面の定めによります。何らかの記載を確認できた{listed.length}社の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>相談所</th>
                    <th className={th}>破談後の成婚料</th>
                    <th className={th}>再入会の条件・費用</th>
                    <th className={th}>成婚退会後のサポート</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {listed.map((r) => (
                    <tr key={r.slug} className={tr}>
                      <td className="px-4 py-3 font-medium text-xs"><Link href={`/review/${r.slug}/`} className={linkCls}>{feeOf(r.slug).name}</Link></td>
                      <td className={cell}>{r.refund || NONE}</td>
                      <td className={cell}>{r.reentry || NONE}</td>
                      <td className={cell}>{r.support || NONE}</td>
                      <td className={cell}>
                        {r.docs.map((d) => (
                          <span key={d.url} className="block"><a href={d.url} {...ext}>{d.label}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              次の{noneRows.length}社は、確認したページに、破談後の成婚料・再入会・成婚退会後の相談に関する記載を確認できませんでした。制度がないという意味ではありません。
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-xs">
              {noneRows.map((r) => (
                <li key={r.slug}>
                  <Link href={`/review/${r.slug}/`} className={linkCls}>{feeOf(r.slug).name}</Link>
                  （確認したページ：
                  {r.docs.map((d, i) => (
                    <span key={d.url}>{i > 0 ? "、" : ""}<a href={d.url} {...ext}>{d.label}</a></span>
                  ))}
                  ）
                </li>
              ))}
            </ul>
            <p className={src}>
              出典：各社の公式サイト（{CHECKED}確認）。エン婚活エージェントは、同日に公式サイトがメンテナンス中だったため、Wayback Machineに保存された2026年11月17日時点のページで確認しました。スマリッジはサービスを一時停止しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>連盟とその他の相談所の記載</h2>
          <div className={bodyCls}>
            <p>
              {total}社のほかに、破談後の扱いを公式ページに記載している連盟・相談所を検索で確認しました。網羅的な調査ではないため、上の集計には含めていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>破談後の成婚料</th><th className={th}>再入会の条件・費用</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {others.map((o) => (
                    <tr key={o.name} className={tr}>
                      <td className="px-4 py-3 font-medium text-xs">{o.name}</td>
                      <td className={cell}>{o.refund}</td>
                      <td className={cell}>{o.reentry}</td>
                      <td className={cell}><a href={o.url} {...ext}>{o.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              クレシャスのように、以前に在籍した相談所とは別の相談所が、破談を経験した方向けの割引を設けている例もあります。<a href={IBJ_FAQ_URL} {...ext}>IBJ（日本結婚相談所連盟）のよくある質問</a>には、成婚料が発生する条件の記載はありますが、破談後の返金や再入会に関する記載は確認できませんでした。
            </p>
            <p className={src}>出典：表内の各公式ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>再入会して{MONTHS}か月で成婚した場合の費用の試算</h2>
          <div className={bodyCls}>
            <p>
              再入会の費用を公式ページの金額で計算できる3社について、初期費用・月会費{MONTHS}か月分・成婚料の合計を、新規入会の場合と比べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>再入会時の初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>再入会の合計</th><th className={th}>新規入会の合計</th><th className={th}>差額</th></tr></thead>
                <tbody>
                  {costs.map((c) => (
                    <tr key={c.name} className={tr}>
                      <td className={cell}>{c.name}</td>
                      <td className={num}>{yen(c.initRe)}</td>
                      <td className={num}>{yen(c.monthly)}</td>
                      <td className={num}>{yen(c.seikonRe)}</td>
                      <td className={num}><strong>{yen(c.totalRe)}</strong></td>
                      <td className={num}>{yen(c.totalNew)}</td>
                      <td className={num}>{yen(c.diff)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              流山おおたかの森の相談所は、初期費用がかからず成婚料も半額になるため、差額は{yen(costs[0].diff)}です。ウェルスマは再入会も新規入会扱いのため、費用は変わりません。再入会の条件を記載していない社では、初期費用が再度必要かどうかを契約前にご確認ください。
            </p>
            <p>
              オーネットの公式コラムは、一般的な説明として、結婚の意思が固まった段階で成婚退会する相談所では、破談後の再入会に入会金がもう一度かかると述べています。書類についても、ツヴァイ・エン婚活エージェント・ウェルスマは、再入会の際に証明書などの再提出が必要と案内しています。
            </p>
            <p className={src}>
              出典：<a href="https://n-otakanomori.com/price/" {...ext}>流山おおたかの森の相談所「料金・サービス内容」</a>、ツヴァイ「<a href="https://www.zwei.com/price/" {...ext}>料金プラン</a>」「<a href="https://www.zwei.com/price/reentry/" {...ext}>再入会割</a>」、<a href="https://www.wealsma.com/plan-2/" {...ext}>ウェルスマ「料金プラン」</a>、<a href={ONET_COLUMN_URL} {...ext}>オーネット公式コラム</a>（{CHECKED}確認、税込）。計算式は「初期費用＋月会費×{MONTHS}＋成婚料」で、お見合い料・オプション・写真代は含みません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>破談が決まった後に確認すること</h2>
          <div className={bodyCls}>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>契約書面を確認する</strong>：成婚の定義、成婚料の発生時期、返金の定め、再入会の条件の4点を確認します。成婚料の発生条件は<Link href="/knowledge/seikonryou-taikaigo/" className={linkCls}>退会後の結婚と成婚料</Link>で社別に整理しています。</li>
              <li><strong>担当者に連絡する</strong>：再入会の優遇の有無、期限、次回の成婚料の扱いをたずね、書面やメールで回答を受け取ります。パートナーエージェントは2019年の公式コラムで、婚約破棄を相談所に必ず報告しなければいけないルールはないとしたうえで、相談することも方法の一つと説明しています。</li>
              <li><strong>記録と支出を整理する</strong>：成婚退会の書類、相手とのやり取り、式場や新居の契約書、領収書を保管します。</li>
              <li><strong>受け取った金品の扱いを決める</strong>：結納金や婚約指輪は、返還するかどうかが争いになることがあります。処分せず、合意した内容を書面に残します。</li>
              <li><strong>再開の時期を決める</strong>：優遇に期限がある相談所では、期限を確認したうえで、気持ちの整理に必要な期間を取ります。</li>
            </ol>
            <p>
              成婚退会の手続きが終わる前に結婚の意思が変わった場合は、手続きを進める前に担当者へ伝えることをおすすめします。会員資格が残っている段階での交際の終え方は、<Link href="/knowledge/shinken-kousai/" className={linkCls}>真剣交際とは</Link>と<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>でご説明しています。
            </p>
            <p className={src}>出典：<a href={PA_COLUMN_URL} {...ext}>パートナーエージェント「結婚相談所を成婚退会したけど？婚約破棄になった場合の対処法」</a>（{CHECKED}確認）。手順は当サイトが整理したものです。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>慰謝料を請求できる場合・請求を受ける場合の考え方</h2>
          <div className={bodyCls}>
            <p>
              法テラスは、婚約を「男女間の結婚しようという合意のこと」とし、両者の合意ができたときに成立すると説明しています。婚約をしても結婚を強制することはできませんが、<strong>正当な理由なく破棄すると、損害賠償責任を負うことがあります</strong>。この考え方は、請求する側にも、請求を受ける側にもあてはまります。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>正当な理由がある場合</strong>：責任を負うことなく婚約を解消できます。法テラスは例として、相手が給料の金額や借金など、生活の重要な部分について無視できないうそをついていた場合を挙げています。</li>
              <li><strong>正当な理由がない場合</strong>：慰謝料などの損害を賠償する必要があると説明されています。</li>
            </ul>
            <p>
              <a href={IBJ_FAQ_URL} {...ext}>IBJのよくある質問</a>では、交際期間が6か月を経過した場合なども成婚料の発生条件に挙げており、相談所の成婚は、結婚の合意がある場合に限られません。そのため、成婚退会をした事実だけで、法律上の婚約が成立していたと判断できるとは限りません。プロポーズや両家への挨拶など、結婚の合意を示す事情とあわせて検討する必要があります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>裁判例</th><th className={th}>判断の要旨</th></tr></thead>
                <tbody>
                  {cases.map((c) => (
                    <tr key={c.no} className={tr}>
                      <td className={cell}><a href={c.url} {...ext}>{c.court}</a><br />{c.no}</td>
                      <td className={cell}>{c.gist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>条文</th><th className={th}>定めている内容（要約）</th></tr></thead>
                <tbody>
                  {laws.map((l) => (
                    <tr key={l.art} className={tr}>
                      <td className={cell}>{l.art}</td>
                      <td className={cell}>{l.gist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              司法統計年報の家事編には、婚約破棄だけを集計した区分はありません。近い区分として、令和7年に全国の家庭裁判所が新たに受け付けた調停は、「婚姻外の男女間の事件」が145件、「離婚その他男女関係解消に基づく慰謝料」が390件でした。いずれも婚約破棄以外の事件を含む区分であり、婚約破棄の件数を示すものではありません。
            </p>
            <p>
              以上は法律の一般的な説明です。請求の可否や金額は個別の事情で異なり、当サイトでは判断できません。具体的な対応は弁護士等にご相談ください。
            </p>
            <p className={src}>
              出典：法テラス「<a href={HOU_KONYAKU_URL} {...ext}>婚約とは何ですか。</a>」「<a href={HOU_KAISHO_URL} {...ext}>婚約を解消する場合には、相手方に賠償をしなければなりませんか。</a>」、<a href={MINPO_URL} {...ext}>e-Gov法令検索「民法」</a>、<a href={SHIHOU_URL} {...ext}>最高裁判所事務総局「令和7年 司法統計年報 3 家事編」第4表</a>、裁判所の裁判例検索（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>内容別の相談先</h2>
          <div className={bodyCls}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談先</th><th className={th}>相談する内容</th><th className={th}>連絡先・条件</th></tr></thead>
                <tbody>
                  <tr className={tr}>
                    <td className={cell}>在籍していた相談所</td>
                    <td className={cell}>成婚料の定め、再入会の条件と期限</td>
                    <td className={cell}>担当者または本部の窓口。回答は書面で受け取る</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}><a href={CAA_188_URL} {...ext}>消費者ホットライン</a></td>
                    <td className={cell}>成婚料の請求や契約内容など、相談所とのトラブル</td>
                    <td className={cell}>局番なしの188。身近な消費生活センターなどの窓口を案内</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}><a href={HOU_SOUDAN_URL} {...ext}>法テラス</a></td>
                    <td className={cell}>慰謝料、結納金、費用の分担など、相手との法的な問題</td>
                    <td className={cell}>0570-078374（平日9時〜21時、土曜9時〜17時）。無料法律相談は、収入や資産が一定基準以下などの条件と審査がある</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}>弁護士</td>
                    <td className={cell}>請求を受けた場合の対応、交渉、訴訟</td>
                    <td className={cell}>費用は依頼前に確認</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              破談後に相手から繰り返し連絡がある、待ち伏せをされるといった場合は、<Link href="/knowledge/stalker/" className={linkCls}>婚活で知り合った相手のストーカー被害と相談先</Link>をご覧ください。中途解約の返金は<Link href="/knowledge/kaiyaku/" className={linkCls}>結婚相談所の解約・返金のルール</Link>で整理しています。
            </p>
            <p className={src}>出典：消費者庁「消費者ホットライン」、法テラス「無料法律相談・弁護士等費用の立替」（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>成婚退会後に破談となった人の割合（公的統計、業界全体の公表値とも確認できず）</li>
              <li>会員だけに交付される契約書面・概要書面の、破談時の成婚料と再入会に関する条項</li>
              <li>エクセレンス青山の再入会コースの現在の金額と条件（確認できた記載は2023年4月のブログのみ）</li>
              <li>ツヴァイの再入会割に、退会からの期限や退会理由の条件があるか</li>
              <li>エン婚活エージェントの{CHECKED}時点の記載（公式サイトがメンテナンス中）</li>
              <li>婚約破棄に限った調停・訴訟の件数と、慰謝料の平均額</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>退会後の結婚と成婚料</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>解約・返金のルール</Link>
            <Link href="/knowledge/propose/" className={pill}>結婚相談所のプロポーズの時期</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉のルール</Link>
            <Link href="/knowledge/norikae/" className={pill}>結婚相談所の乗り換え</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>結婚相談所の成婚率</Link>
            <Link href="/knowledge/stalker/" className={pill}>ストーカー被害と相談先</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className={sec}>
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

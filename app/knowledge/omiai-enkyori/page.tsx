import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 遠方のお相手とのお見合い（場所・オンラインの可否・交通費）と、遠距離の仮交際（交際期間・会う頻度・宿泊の扱い）について、
// 連盟・結婚相談所の公式ページを 2026-12-23 に当サイトが直接取得して確認したもの（推測で埋めていない）。
// ■ 比較表（rows の14件。行を変えたら title・本文の件数も直す）
// ・IBJ ルール＆マナー https://www.ibjapan.com/success/manners/ 〈お見合いの申込み〉〈お見合いの場所〉〈交際期間〉〈交際期間中の禁止事項〉
//   お見合いの仕組みと流れ https://www.ibjapan.com/success/omiai/ 〈お見合い場所〉（1時間程度）、コラム https://www.ibjapan.com/marriage/p_3752/ （2018-10-11）
// ・NNR 手引き（男性用PDF・作成日 2026-10-06）https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf 〈お見合い場所〉〈交際期間について〉ほか
// ・日本仲人協会 https://omiaink.com/member/flow/ STEP5、https://omiaink.com/member/faq/
// ・オーネット https://onet.co.jp/service/qa/ 、体験談 https://onet.co.jp/experiences/detail/10133/ （2026-10-01）
// ・パートナーエージェント コラム https://www.p-a.jp/contents/omiai/type/long_distance/ （掲載日の記載なし）
// ・naco-do https://naco-do.com/blog/marriage_agency/nacodo-flow/ （最終更新 2026-12-22）、https://naco-do.com/blog/marriage_agency/online-matchmaking/
// ・ノッツェ https://www.nozze.com/enquete/2274/ （2022-07-22）
// ・リングベル https://ringbell-marriage.com/faq 、規約 https://ringbell-marriage.com/terms 第4条
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq
// ・ベルロード縁結びサポート https://online.bell-road.com/sitsu/ 、BELL_KARI_URL
// ・ウェルスマ https://www.wealsma.com/konkatu-knowledge/2181/ （2022-11-05公開・2024-11-14更新）
// ・グッドラックステージ https://goodluck-stage.jp/blog/2200/ （2025-07-26公開・2026-10-31更新）
// ・サロン・ド・パリテ https://salondeparite.com/konkatsu-for-transferees/ （2026-08-04）
// ・ラナスマイル https://lana-smile.com/long-distance-relationship/ （2023-12-25更新）
// ・件数の内訳：申し込んだ側が出向く／受けた側の希望＝NNR・ノッツェ・ベルロード・グッドラック・パリテ・ラナ（6件）。
//   オンラインお見合いに対応・可能と記載＝NNR・日本仲人協会・naco-do・リングベル・P!っと・ウェルスマ・グッドラック・パリテ・ラナ（9件）。
//   交通費を移動する本人／会員の負担と明記＝naco-do・ノッツェ・リングベル・ベルロード（4件）。
// ■ 表の外：東京フォリパートナー https://folli.jp/konkatsu-dictionary/22509/ Q4・Q8、
//   IBJ加盟店ブログ bouquet https://www.ibjapan.com/area/aichi/74074/blog/30919/ （2020-04-13）、ヒマワリブーケ https://www.ibjapan.com/area/fukuoka/79427/blog/32158/ （2020-05-05）
//   さっぽろ結婚支援センター https://www.kekkon-center.city.sapporo.jp/faq と、オンラインお見合いの案内PDF
// ■ 統計・運賃
// ・IBJ結婚みらい研究所（2026-10-16）https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1241/ 9,258組。交際日数119日は同ページのグラフ画像から。
//   5,322組・3,333組・36.0%は、9,258組・県外3,936組・別地方603組から当サイトが計算。
// ・社人研 第9回人口移動調査（2023年）https://www.ipss.go.jp/ps-idou/j/migration/m09/ido9gaiyou_rev2501.pdf 図III-3（p.13）
// ・JR西日本・JR東海（2026-10-16）https://www.westjr.co.jp/press/article/2026/10/16/items/261016_00_press_shinkansen_ryoukin.pdf 【参考】主な区間の発売額
// ■ 取得できず：ツヴァイ（403）、エン婚活エージェント（システムメンテナンス中・503）、高知県の助成制度ページ（403。/knowledge/kochi/ の2026-11-22確認分を引用）

const CHECKED = "2026年12月23日";
const TITLE = "遠距離のお見合いはどこで会う？交通費の負担と仮交際の期間・会う頻度｜連盟・結婚相談所14件の公式記載を比較";
const DESCRIPTION =
  "遠距離のお見合いは、申し込んだ側がお相手の地域へ出向くと案内する連盟・相談所が14件中6件、オンライン対応の記載は9件でした。交通費の負担、仮交際の期間と延長、会う頻度、新幹線の往復額を公式情報で整理しています。";

const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai/";
const IBJ_COLUMN_URL = "https://www.ibjapan.com/marriage/p_3752/";
const IBJ_LAB_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1241/";
const NNR_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NAKOUDO_FLOW_URL = "https://omiaink.com/member/flow/";
const NAKOUDO_FAQ_URL = "https://omiaink.com/member/faq/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const ONET_STORY_URL = "https://onet.co.jp/experiences/detail/10133/";
const PA_URL = "https://www.p-a.jp/contents/omiai/type/long_distance/";
const NACODO_FLOW_URL = "https://naco-do.com/blog/marriage_agency/nacodo-flow/";
const NACODO_ONLINE_URL = "https://naco-do.com/blog/marriage_agency/online-matchmaking/";
const NOZZE_URL = "https://www.nozze.com/enquete/2274/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const PIP_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const BELL_URL = "https://online.bell-road.com/sitsu/";
const BELL_KARI_URL =
  "https://online.bell-road.com/%e4%bb%ae%e4%ba%a4%e9%9a%9b%e3%81%a8%e7%9c%9f%e5%89%a3%e4%ba%a4%e9%9a%9b%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/";
const WELLSMA_URL = "https://www.wealsma.com/konkatu-knowledge/2181/";
const GOODLUCK_URL = "https://goodluck-stage.jp/blog/2200/";
const PARITE_URL = "https://salondeparite.com/konkatsu-for-transferees/";
const LANA_URL = "https://lana-smile.com/long-distance-relationship/";
const FOLLI_URL = "https://folli.jp/konkatsu-dictionary/22509/";
const BOUQUET_URL = "https://www.ibjapan.com/area/aichi/74074/blog/30919/";
const HIMAWARI_URL = "https://www.ibjapan.com/area/fukuoka/79427/blog/32158/";
const SAPPORO_FAQ_URL = "https://www.kekkon-center.city.sapporo.jp/faq";
const SAPPORO_PDF_URL = "https://www.kekkon-center.city.sapporo.jp/wp-content/themes/kekkon-center/img/faq/about_online_omiai.pdf";
const IDO_URL = "https://www.ipss.go.jp/ps-idou/j/migration/m09/ido9gaiyou_rev2501.pdf";
const JR_URL = "https://www.westjr.co.jp/press/article/2026/10/16/items/261016_00_press_shinkansen_ryoukin.pdf";

const NONE = "公開ページで確認できず";

type Row = { name: string; kind: string; place: string; online: string; fare: string; doc: string; url: string };

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    kind: "連盟",
    place: "場所は婚活カウンセラーと相談のうえで決定。遠方のお相手に申し込む場合は、事前に担当の婚活カウンセラーへ相談。どちらが移動するかの記載は確認できず",
    online: NONE,
    fare: NONE,
    doc: "お見合いと交際のルール＆マナー",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    kind: "連盟",
    place: "原則として申し込みを受けた側の希望に合わせる（双方の承諾があればこの限りではない）。遠方の方へ申し込む場合は、お相手の住まいの地域で行われることを想定して申し込む",
    online: "対面・オンライン・両方可のいずれかをプロフィールに表記でき、申し込み時にも選択できる",
    fare: NONE,
    doc: "会員向け手引き（男性用PDF）",
    url: NNR_URL,
  },
  {
    name: "日本仲人協会",
    kind: "連盟",
    place: "婚活アドバイザーが指定した場所。遠方の場合の記載は確認できず",
    online: "対応している結婚相談所もある",
    fare: NONE,
    doc: "成婚までの流れ",
    url: NAKOUDO_FLOW_URL,
  },
  {
    name: "オーネット",
    kind: "相談所",
    place: NONE,
    online: NONE,
    fare: NONE,
    doc: "よくある質問",
    url: ONET_QA_URL,
  },
  {
    name: "パートナーエージェント",
    kind: "相談所",
    place: NONE,
    online: "お見合いの可否は確認できず。交際中のオンラインデートの活用を案内",
    fare: "負担者の定めは確認できず。会いに来たお相手がかけた交通費も考慮する必要があると説明",
    doc: "コラム「遠距離の方とのお見合い」",
    url: PA_URL,
  },
  {
    name: "naco-do（ナコード）",
    kind: "相談所",
    place: "1回目から対面で会うこともできると案内。どちらが移動するかの記載は確認できず",
    online: "まずオンラインで60分ほど話すことをすすめ、遠方のお相手とも会いやすくなると説明",
    fare: "お見合いやデートの交通費・飲食代は、月額料金とは別に必要",
    doc: "活動の流れの解説（2026年12月22日更新）",
    url: NACODO_FLOW_URL,
  },
  {
    name: "ノッツェ",
    kind: "相談所",
    place: "決まったルールは特になく、一般的には申し込んだ側がお相手の希望する場所まで出向く。中間地点になるかはお相手との連絡次第",
    online: "お見合いの可否は確認できず。交際中のオンラインデートを案内",
    fare: "基本的に移動する本人が負担",
    doc: "遠距離婚活の解説（2022年7月22日）",
    url: NOZZE_URL,
  },
  {
    name: "リングベル",
    kind: "相談所（IBJの会員が対象）",
    place: NONE,
    online: "お相手と双方が合意した場合に可能。日程調整とZoomの設定は相談所が行う",
    fare: "お見合い当日の交通費は実費",
    doc: "よくある質問",
    url: RINGBELL_FAQ_URL,
  },
  {
    name: "P!っと縁結び",
    kind: "相談所",
    place: NONE,
    online: "遠方のお相手とのお見合いを希望する際は、Zoom等によるオンラインお見合いにも対応",
    fare: NONE,
    doc: "よくあるご質問",
    url: PIP_URL,
  },
  {
    name: "ベルロード縁結びサポート",
    kind: "相談所（IBJ加盟）",
    place: "基本的に、お見合いを申し受けた本人が決定する",
    online: NONE,
    fare: "お見合い場所への交通費は自身で負担",
    doc: "よくある質問",
    url: BELL_URL,
  },
  {
    name: "ウェルスマ",
    kind: "相談所（IBJ加盟）",
    place: "遠距離の場合、帰省や出張と合わせられる場合を除き、出向いてのお見合いは行わないと説明。最初の対面デートは、申し込んだ側が会いに行くのが基本",
    online: "遠距離の場合は基本的にオンライン。1〜2時間",
    fare: "真剣交際後は、会いに行く回数と費用を2人で負担",
    doc: "遠距離交際の解説（2024年11月14日更新）",
    url: WELLSMA_URL,
  },
  {
    name: "グッドラックステージ",
    kind: "相談所（IBJ加盟）",
    place: "申し込んだ側が、お相手の指定する場所まで出向くのが基本と説明",
    online: "遠方同士の場合はオンラインで行うことも多い",
    fare: "お見合い時の定めは確認できず。交際に進んだ後は、どちらが移動するかを早めに話し合うよう案内",
    doc: "遠距離交際の解説（2026年10月31日更新）",
    url: GOODLUCK_URL,
  },
  {
    name: "サロン・ド・パリテ",
    kind: "相談所（IBJ加盟）",
    place: "原則として申し込みをされた側の希望が優先。お相手の配慮で中間地点になる場合もある",
    online: "可能。ただし対面を希望する方のほうが多い印象と説明",
    fare: "交通費や移動時間が必要になることを前提として考えるよう案内",
    doc: "遠方婚活の解説（2026年8月4日）",
    url: PARITE_URL,
  },
  {
    name: "ラナスマイル",
    kind: "相談所（IBJ加盟）",
    place: "申し込んだ側が出向くのが一般的。中間地点で会う場合もある",
    online: "国内の遠距離でもオンラインが一般的になったと説明",
    fare: "申し込みを受けた側が交通費に配慮する場合もあると説明",
    doc: "遠距離交際の解説（2023年12月25日更新）",
    url: LANA_URL,
  },
];

const timeRows: { name: string; time: string; doc: string; url: string }[] = [
  { name: "naco-do", time: "オンラインで60分ほど（別の記事では通常1時間程度）", doc: "活動の流れの解説（2026年12月22日更新）", url: NACODO_FLOW_URL },
  { name: "ウェルスマ", time: "オンラインで1〜2時間", doc: "遠距離交際の解説（2024年11月14日更新）", url: WELLSMA_URL },
  { name: "ブライダルサロンbouquet（IBJ加盟）", time: "オンラインは45分程度を推奨。対面は1時間が目安", doc: "相談所のブログ（2020年4月13日）", url: BOUQUET_URL },
  { name: "ヒマワリブーケ（IBJ加盟）", time: "オンラインは30〜40分。対面は60分程度", doc: "相談所のブログ（2020年5月5日）", url: HIMAWARI_URL },
  { name: "参考：IBJ（対面）", time: "1時間程度が目安", doc: "お見合いの仕組みと流れ", url: IBJ_OMIAI_URL },
  { name: "参考：NNR", time: "60〜90分程度が目安（対面・オンラインの区別の記載なし）", doc: "会員向け手引き（男性用PDF）", url: NNR_URL },
];

const fareRows: { route: string; one: number }[] = [
  { route: "東京〜名古屋", one: 11300 },
  { route: "東京〜新大阪", one: 14720 },
  { route: "東京〜岡山", one: 17770 },
  { route: "東京〜広島", one: 19760 },
  { route: "新大阪〜広島", one: 10950 },
  { route: "新大阪〜博多", one: 16020 },
];

const periodRows: { name: string; base: string; ext: string; doc: string; url: string }[] = [
  { name: "IBJ", base: "お見合い日から3ヵ月間がルール", ext: "事情により延長を希望する場合は、必ず婚活カウンセラーに相談。延長して通算6ヵ月を経過すると成婚とみなす", doc: "ルール＆マナー", url: IBJ_MANNERS_URL },
  { name: "NNR", base: "お見合い日を起点に3か月", ext: "やむを得ない事情がある場合、双方の相談室に相談し、お相手の同意が得られれば最長6か月", doc: "会員向け手引き", url: NNR_URL },
  { name: "オーネット（IBJ会員との交際）", base: "原則3ヶ月", ext: "延長の記載は確認できず。自社の会員同士の交際とは進め方が異なる", doc: "よくある質問", url: ONET_QA_URL },
  { name: "リングベル", base: "原則3ヶ月", ext: "延長して通算6ヶ月を経過した場合は成婚とみなす", doc: "利用規約 第4条", url: RINGBELL_TERMS_URL },
  { name: "ベルロード縁結びサポート", base: "仮交際と真剣交際を合わせて原則3か月", ext: "最大6か月", doc: "よくある質問", url: BELL_URL },
];

const freqRows: { name: string; freq: string; doc: string; url: string }[] = [
  { name: "グッドラックステージ", freq: "仮交際中は2週間に1回。会わない週はビデオ通話の日を設ける", doc: "解説ページ", url: GOODLUCK_URL },
  { name: "東京フォリパートナー", freq: "月1〜2回が目安。オンライン通話で補う", doc: "婚活辞典 Q4", url: FOLLI_URL },
  { name: "ウェルスマ", freq: "月1回は会う。真剣交際では最低でも月1〜2回", doc: "解説ページ", url: WELLSMA_URL },
  { name: "ノッツェ", freq: "月1回など頻度を決めるか、次に会う予定を決めておく", doc: "解説ページ", url: NOZZE_URL },
  { name: "参考：NNR（近距離の場合）", freq: "週1〜2回程度。初回のデートは交際成立後1週間以内が理想で、オンラインデートも可", doc: "会員向け手引き", url: NNR_URL },
];

const distanceRows: { name: string; pairs: string; share: string; days: string }[] = [
  { name: "同じ都道府県", pairs: "5,322組", share: "57.5%", days: "124日" },
  { name: "同じ地方の別の都道府県", pairs: "3,333組", share: "36.0%", days: "119日" },
  { name: "別の地方（遠距離）", pairs: "603組", share: "6.5%", days: "120日" },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/omiai-enkyori/" },
};

const faqs = [
  {
    q: "遠距離のお見合いは、どちらの地域で行いますか？",
    a: "当サイトが2026年12月23日に確認した14件のうち、6件が「申し込んだ側が出向く」または「申し込みを受けた側の希望に合わせる」と案内していました。日本仲人連盟（NNR）の手引きは、原則として申し込みを受けた側の希望に合わせると定めています。IBJの会員向けのルールには、どちらが移動するかの記載は確認できず、遠方のお相手に申し込む場合は事前に担当の婚活カウンセラーへ相談するよう案内しています。",
  },
  {
    q: "遠方のお相手とのお見合いの交通費は、誰が負担しますか？",
    a: "ノッツェは、交通費は基本的に移動する本人が持つと説明しています。リングベルは実費、ベルロード縁結びサポートは自身で負担、naco-doは月額料金とは別に必要と案内しています。交通費をお相手や相談所が負担すると定めた公式ページは、確認した範囲ではありませんでした。",
  },
  {
    q: "オンラインだけで仮交際に進めますか？",
    a: "オンラインでお見合いを行い、双方が希望すれば仮交際に進む流れは、ウェルスマやグッドラックステージなどが案内しています。日本仲人連盟（NNR）は、交際が決まった後の最初のデートはオンラインデートも可としています。一方、お相手が対面を希望する場合もあるため、方法はお申し込みの前に担当者へご確認ください。",
  },
  {
    q: "遠距離の場合、仮交際の期間を3か月より延ばせますか？",
    a: "遠距離を理由に期間を自動的に延ばす規定は確認できませんでした。IBJは、事情により延長を希望する場合は婚活カウンセラーに相談するよう案内しています。日本仲人連盟（NNR）は、双方の相談室に相談し、お相手の同意が得られれば最長6か月まで延長できるとしています。IBJ・リングベルでは、延長して通算6か月を経過すると成婚とみなされます。",
  },
  {
    q: "遠距離の仮交際では、どのくらいの頻度で会えばよいですか？",
    a: "公式ページで確認できた目安は、月1回から2週間に1回でした。東京フォリパートナーは月1〜2回、グッドラックステージは2週間に1回、ウェルスマは月1回と案内しています。いずれも各相談所の案内で、連盟が定めたルールではありません。",
  },
  {
    q: "会いに行ったときに、泊まりがけで会ってもよいですか？",
    a: "IBJは、交際期間中の旅行を禁止し、「宿泊」「宿泊をともなう旅行」などを成婚とみなすと定めています。日本仲人連盟（NNR）は、宿泊を伴う旅行は別室でも成婚と同等になるとしています。自分だけが現地で宿泊する場合の扱いは公開ページで確認できなかったため、宿泊が必要な日程になるときは、事前に担当者へご確認ください。",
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
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-enkyori/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "遠距離のお見合いと仮交際", item: "https://mu-su-bi-ba.com/knowledge/omiai-enkyori/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const nameTd = "px-4 py-3 text-[#2C2C2C] min-w-[150px]";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const inLink = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" };
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function KnowledgeOmiaiEnkyori() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "遠距離のお見合いと仮交際" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（連盟・結婚相談所の記載、IBJ結婚みらい研究所の集計、人口移動調査、新幹線の発売額は、同日に各公式ページで確認。件数と往復額の計算は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />遠方の方ともお見合いできます。対面では、申し込んだ側がお相手の地域へ出向くとする案内が多く見られます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>会う場所</strong>：確認した14件のうち<strong>6件</strong>が、申し込んだ側が出向く、または申し込みを受けた側の希望に合わせると案内しています。日本仲人連盟（NNR）は手引きで原則として定めています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>オンライン</strong>：<strong>9件</strong>が、オンラインお見合いに対応している、または可能と記載しています。お相手の合意が必要です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交通費</strong>：<strong>4件</strong>が、移動する本人または会員の負担と記載しています。お相手や相談所が負担すると定めた公式ページは、確認した範囲ではありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>仮交際</strong>：遠距離でも交際期間は原則3か月です。IBJで2025年に成婚した方の交際日数（中央値）は、<strong>別の地方に住む2人が120日、同じ都道府県の2人が124日</strong>でした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>お見合いの場所・オンラインの可否・交通費（14件の比較）</h2>
          <div className={body}>
            <p>遠方のお相手とのお見合いについて、連盟3件と結婚相談所11件の公開ページの記載を整理しました。「IBJ加盟」とした相談所の記載はその相談所の案内であり、IBJ全体のルールではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>場所・移動する側</th><th className={th}>オンラインお見合い</th><th className={th}>交通費</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className={tr}>
                      <td className={nameTd}>{r.name}<br /><span className="text-xs text-[#8B8580]">{r.kind}</span></td>
                      <td className={td}>{r.place}</td>
                      <td className={td}>{r.online}</td>
                      <td className={td}>{r.fare}</td>
                      <td className={td}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              場所について案内があった6件は、NNR・ノッツェ・ベルロード縁結びサポート・グッドラックステージ・サロン・ド・パリテ・ラナスマイルです。申し込みを受けた側が移動することを原則とする記載は、確認した範囲ではありませんでした。NNRは双方の承諾があれば例外を認めており、ノッツェ・サロン・ド・パリテ・ラナスマイルは中間地点で会う場合にも触れています。
            </p>
            <p>
              IBJの会員向けのルールでは、遠方のお相手に申し込む前に婚活カウンセラーへ相談するよう求めています。お相手が承諾したお見合いは原則として取り消せないため、移動できる日程と費用を確かめてからお申し込みください。成立後に取りやめた場合の費用は<Link href="/knowledge/omiai-cancel/" className={inLink}>お見合いのキャンセル料</Link>のページで整理しています。
            </p>
            <p>
              公的な結婚支援センターでは、札幌市の「さっぽろ結婚支援センター」が、申し込まれた会員が日時と場所（対面またはオンライン）を最大5候補まで提案し、双方の合意で決めると案内しています。お見合いの時間は最大1時間で、交通費や飲食代は個人の負担です。
            </p>
            <p className={src}>出典：表内の各公式ページ、<a href={NAKOUDO_FAQ_URL} {...ext}>日本仲人協会「よくあるご質問」</a>、<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくあるご質問」</a>（いずれも{CHECKED}確認）。パートナーエージェントのコラムは掲載日の記載がありません。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>オンラインお見合いの時間と料金</h2>
          <div className={body}>
            <p>オンラインお見合いの時間は、相談所の案内によって30分から2時間まで幅がありました。IBJとNNRの公開ページでは、オンラインに限った時間の定めは確認できませんでした。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>お見合いの時間</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {timeRows.map((r) => (
                    <tr key={r.name} className={tr}><td className={nameTd}>{r.name}</td><td className={td}>{r.time}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              オンラインお見合いに限った追加料金を定めた記載は、確認した範囲ではありませんでした。naco-doはお見合い0円、リングベルはお見合いのたびの料金はかからないと案内しています。日本仲人協会は、指定のアプリをダウンロードする場合も別途料金は発生しないとしています。NNRの手引きでは、オンラインの場合はお茶代の支払いもありません。対面でのお茶代の扱いは<Link href="/knowledge/omiai-warikan/" className={inLink}>お見合いのお茶代と割り勘</Link>のページをご覧ください。
            </p>
            <p>
              Zoomの設定を誰が行うかも異なります。リングベルでは相談所の担当者が行い、さっぽろ結婚支援センターでは、お見合いを申し込んだ会員が主催者（ホスト）を担い、原則として自宅で行うよう求めています。
            </p>
            <p className={src}>出典：表内の各公式ページ、<a href={NACODO_ONLINE_URL} {...ext}>naco-do「オンライン婚活」の解説</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>、<a href={NAKOUDO_FAQ_URL} {...ext}>日本仲人協会「よくあるご質問」</a>、<a href={SAPPORO_PDF_URL} {...ext}>さっぽろ結婚支援センター「オンラインお見合いのご利用について」（PDF）</a>（いずれも{CHECKED}確認）。bouquetとヒマワリブーケは2020年の記事のため、現在の案内と異なる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>交通費の目安（新幹線の往復額）</h2>
          <div className={body}>
            <p>交通費は区間によって大きく変わります。JR東海・JR西日本が公表している「のぞみ」「みずほ」の普通車指定席の発売額（通常期・おとな片道）をもとに、往復額と、3か月間に月2回ずつ（計6往復）会う場合の額を当サイトが計算しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区間</th><th className={th}>片道</th><th className={th}>往復</th><th className={th}>6往復を1人で負担</th><th className={th}>交互に移動（1人3往復）</th></tr></thead>
                <tbody>
                  {fareRows.map((r) => (
                    <tr key={r.route} className={tr}><td className={nameTd}>{r.route}</td><td className={td}>{yen(r.one)}</td><td className={td}>{yen(r.one * 2)}</td><td className={td}>{yen(r.one * 12)}</td><td className={td}>{yen(r.one * 6)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「のぞみ」「みずほ」の指定席特急料金は、2027年7月1日購入分から改定される予定です。東京〜新大阪の片道は14,720円から15,420円になり、往復では1,400円の増額となります。早期予約の割引商品や在来線・飛行機・高速バスの利用により、実際の額は変わります。
            </p>
            <p>
              自治体の助成が利用できる場合もあります。高知県には、県外にお住まいで高知県へのU・Iターンを検討している独身の方が、マッチングのお引き合わせなどで来県した際に、往復交通費の半額相当と宿泊費の一部を助成する制度があります（2026年11月22日に当サイトが確認）。上限額と対象期間は<Link href="/knowledge/kochi/" className={inLink}>高知県の結婚支援</Link>のページに掲載しています。県のセンターを利用した場合の制度で、民間の結婚相談所のお見合いが対象になるかは確認できていません。
            </p>
            <p className={src}>出典：<a href={JR_URL} {...ext}>JR東海・JR西日本「東海道・山陽新幹線における『のぞみ』・『みずほ』号の指定席特急料金等の見直し」（2026年10月16日・PDF）</a>〈【参考】主な区間の発売額〉（{CHECKED}確認）。往復以降の額は当サイトが計算した値で、駅までの交通費・飲食代・宿泊費は含みません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>遠距離の仮交際の期間と延長</h2>
          <div className={body}>
            <p>仮交際の期間は、遠距離かどうかにかかわらず、お見合いの日から原則3か月とする連盟・相談所が中心です。遠距離を理由に期間を自動的に延ばす規定は確認できませんでした。延長する場合の扱いは次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>交際期間</th><th className={th}>延長の扱い</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {periodRows.map((r) => (
                    <tr key={r.name} className={tr}><td className={nameTd}>{r.name}</td><td className={td}>{r.base}</td><td className={td}>{r.ext}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              NNRの手引きは、期間中に1〜2回しか会っていない場合について、交際の延長も選択肢の一つとしながら、気持ちがないまま期間を延ばさず、交際の中止も視野に入れるよう案内しています。会える回数が限られる遠距離では、期間の残りと次に会う日を担当者と共有しておくことが大切です。
            </p>
            <p>
              <strong>宿泊の扱いにもご注意ください。</strong>IBJは交際期間中の旅行を禁止し、「宿泊」「宿泊をともなう旅行」などを、成婚の意思にかかわらず成婚とみなすと定めています。NNRは、宿泊を伴う旅行は別室でも成婚と同等になるとしています。リングベルの規約とP!っと縁結びのよくある質問にも、宿泊を成婚とみなす記載があります。遠方のお相手に会いに行き、現地で1人で宿泊する場合の扱いは公開ページで確認できなかったため、日帰りが難しい日程では事前に担当者へご確認ください。
            </p>
            <p className={src}>出典：表内の各公式ページ、<a href={BELL_KARI_URL} {...ext}>ベルロード縁結びサポート「仮交際と真剣交際について」</a>、<a href={PIP_URL} {...ext}>P!っと縁結び「よくあるご質問」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>遠距離の仮交際で会う頻度と会う場所</h2>
          <div className={body}>
            <p>会う頻度について、連盟が遠距離に限って定めたルールは確認できませんでした。相談所の案内では、月1回から2週間に1回が目安とされています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>会う頻度の目安</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {freqRows.map((r) => (
                    <tr key={r.name} className={tr}><td className={nameTd}>{r.name}</td><td className={td}>{r.freq}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              月1回のペースでは、お見合いの後の3か月間に会えるのは3回ほどです。2週間に1回であれば6回ほどになります（当サイトによる計算）。オーネットは、広島県と愛媛県に住む会員同士が、月1回を基本に会いながら出会いから約1年で成婚した例を紹介しています。オーネットの会員同士の交際は、IBJ会員との交際とは進め方が異なります。
            </p>
            <p>
              会う場所は、仮交際に進んだ後は2人で相談して決めるのが基本です。IBJは2018年のコラムで、中間地点で待ち合わせるか、男性が女性の住む地域へ赴くほうが無難と案内しています。東京フォリパートナーは、交互に訪問して費用を折半する方法が一般的と説明しています。ウェルスマも、真剣交際後は会いに行く回数と費用を2人で負担するとしています。会えない期間の連絡の取り方は<Link href="/knowledge/konkatsu-line-hindo/" className={inLink}>婚活のLINEの頻度</Link>のページで比較しています。
            </p>
            <p className={src}>出典：表内の各公式ページ、<a href={IBJ_COLUMN_URL} {...ext}>IBJ「お見合いの遠距離交際を成功させるコツ！」（2018年10月11日）</a>、<a href={ONET_STORY_URL} {...ext}>オーネット 婚活体験談（2026年10月1日）</a>（いずれも{CHECKED}確認）。体験談は1組の例で、結果を保証するものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>県外・遠距離で成婚した人の割合と交際日数</h2>
          <div className={body}>
            <p>IBJ結婚みらい研究所は、2025年にIBJの結婚相談所ネットワークで成婚した国内在住の9,258組について、お相手との居住地の関係を公表しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>2人の居住地</th><th className={th}>組数</th><th className={th}>割合</th><th className={th}>交際日数（中央値）</th></tr></thead>
                <tbody>
                  {distanceRows.map((r) => (
                    <tr key={r.name} className={tr}><td className={nameTd}>{r.name}</td><td className={td}>{r.pairs}</td><td className={td}>{r.share}</td><td className={td}>{r.days}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              県外のお相手と成婚した2人は42.5%を占めますが、その84.7%は同じ地方の中の組み合わせでした。地方をまたぐ成婚は約15組に1組です。交際日数に大きな差はありませんが、この集計は成婚した2人だけが対象です。遠距離で交際が終了した方は含まれないため、遠距離でも同じ割合で成婚できることを示すものではありません。
            </p>
            <p>
              同じ都道府県のお相手と成婚した割合は、地域によっても異なります。成婚者が200人以上の19都道府県のうち、北海道は87.1%、愛知県は82.2%と高く、埼玉県は35.8%、千葉県は35.0%、京都府は32.1%でした。
            </p>
            <p>
              公的な統計では、国立社会保障・人口問題研究所の第9回人口移動調査（2023年）が、過去5年間に現在の住まいへ移った理由を調べています。「結婚・離婚」を理由とする割合は、同じ都道府県の別の市区町村から移った人で12.7%、他の都道府県から移った人で7.5%でした。結婚と離婚を合わせた値で、結婚前にお相手がどこに住んでいたかを示す統計ではありません。結婚後の転勤や勤務地の考え方は<Link href="/knowledge/tenkin/" className={inLink}>転勤族の結婚と婚活</Link>のページで整理しています。
            </p>
            <p className={src}>出典：<a href={IBJ_LAB_URL} {...ext}>IBJ結婚みらい研究所「成婚白書」特別企画（2026年10月16日）</a>、<a href={IDO_URL} {...ext}>国立社会保障・人口問題研究所「第9回人口移動調査 結果の概要」図III-3（PDF）</a>（いずれも{CHECKED}確認）。IBJの「遠距離」は、全国を10に分けた地方ブロックが異なる組み合わせを指します。同じ都道府県と同じ地方の組数、36.0%は、公表された組数から当サイトが計算した値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>遠方のお相手に申し込む前の確認点</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>対面の場合、どちらの地域で行うか。オンラインを希望できるか</li>
              <li>オンラインお見合いの時間、使用するアプリ、設定を行う担当者</li>
              <li>交通費の負担と、1か月に移動できる回数・予算</li>
              <li>交際期間の延長が認められる条件と、成婚とみなされる時期</li>
              <li>会いに行くために宿泊が必要な場合の扱い</li>
              <li>結婚後に住む地域について、お互いが変更できる範囲</li>
            </ul>
            <p>
              連盟の異なるお相手とお見合いする場合は、どちらのルールに従うかも担当者へご確認ください。連盟ごとの特徴は<Link href="/knowledge/renmei/" className={inLink}>結婚相談所の連盟</Link>、申し込みから成立までの流れは<Link href="/knowledge/omiai-moshikomi/" className={inLink}>お見合いの申し込み</Link>のページで解説しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>ツヴァイは公式サイトを取得できず（403）、エン婚活エージェントは{CHECKED}時点で公式サイトがシステムメンテナンス中だったため、比較表に掲載していません。</li>
              <li>IBJの公開ページでは、遠方のお見合いで移動する側、交通費の負担、オンラインお見合いの時間・料金の定めを確認できませんでした。加盟相談所には「申し込んだ側が出向くのが基本」とする説明がありますが、IBJの公開ルールでは同じ記載を確認できていません。</li>
              <li>オーネットの公開ページでは、会員同士が遠方の場合の場所の決め方と、オンラインお見合いの可否を確認できませんでした。</li>
              <li>遠距離のお見合いから仮交際・成婚に進む割合を、近距離と比べた公的な統計は確認できませんでした。</li>
            </ul>
            <p className={src}>確認日：{CHECKED}。掲載情報は変わることがあるため、ルールと費用は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いの申し込み</Link>
            <Link href="/knowledge/omiai-warikan/" className={pill}>お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-cancel/" className={pill}>お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-kekka/" className={pill}>お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/konkatsu-line-hindo/" className={pill}>婚活のLINEの頻度</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/tenkin/" className={pill}>転勤族の結婚と婚活</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

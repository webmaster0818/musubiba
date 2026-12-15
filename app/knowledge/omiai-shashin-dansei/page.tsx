import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 男性のお見合い写真（結婚相談所のプロフィール写真）について、連盟・結婚相談所の公式ページ（よくある質問・料金ページ・自社記事）と、
// 写真スタジオの公式料金ページを 2026-12-14 に当サイトが直接取得して確認したもの（推測で埋めていない）。統計表（e-Stat）は使用していない。
// 【連盟・結婚相談所】
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/marriage/p_5834/ 「結婚相談所で婚活写真が重要な理由とスタジオ撮影がおすすめな理由」（投稿日 2019/03/29 と表示）
//   〈過度な加工やフィルター〉〈プロフィール写真の必要枚数〉（サブ写真最大3枚＋メイン2枚＝計5枚）〈婚活写真は自撮りよりスタジオ撮影がおすすめ〉〈男性の場合・服装〉
//   https://www.ibjapan.com/success/profile 〈お見合いで写真が大切な理由〉〈IBJの提携フォトスタジオ〉
//   https://www.ibjapan.com/photostudio/ 提携フォトスタジオ一覧（会員専用の優待プラン・予約は所属相談所経由・料金はスタジオで支払い）。
//   掲載枠の数は当サイトが数えた値：北海道・東北3／北陸・甲信越2／関東22／関西9／東海3／中国・四国2／九州・沖縄・その他4＝計45（同一チェーンの複数掲載を含む。page/2/ は1ページ目と同一内容）
//   ※「日本結婚相談所連盟」はIBJの連盟名（オーネット https://onet.co.jp/service/qa/ に「日本結婚相談所連盟（IBJ）」と記載）。表では1行にまとめた。
// ・リングベル https://ringbell-marriage.com/faq 〈プロフィール写真はどのようなものが使えますか？〉〈提携スタジオでの撮影サービスはありますか？〉〈月会費以外にかかる費用はありますか？〉
//   https://ringbell-marriage.com/flow 〈提携スタジオの紹介〉（スターメーカースタジオ リングベル特別プラン 男性8,000円、マッチングフォト 10,800円〜、ほか全国約50スタジオ）
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq 〈誰でも入会できますか？〉提出書類「プロフィール写真1枚以上(3ヶ月以内に撮影したカラー写真)」
// ・エン婚活エージェント https://en-konkatsu.com/faq/ Q31〈顔写真非公開で活動可能でしょうか？〉Q32〈プロフィール写真はどのように用意したらいいですか？〉Q58〈追加費用〉、Q18付近〈オプションサービス（有料）〉
// ・naco-do https://naco-do.com/question/ 〈プロフィール写真に決まりはありますか？〉〈写真は自撮りでも良いですか？〉〈費用はいくらかかりますか？〉（JavaScript描画のため headless で取得）
// ・サンマリエ https://www.sunmarie.co.jp/price/ 料金表・コース内容（プロフィールフォト撮影＝安心セット・プレミアムセットに含まれ、ベーシックサポートには含まれない。カジュアル写真撮影＝プレミアムセットのみ）
//   ※表の○×はアイコン表示のため、ページのJavaScript（コース比較データ）で確認した。
// ・オーネット https://onet.co.jp/service/entry/option/ 自分磨きサービス「プロフィールフォト（ヘアメイク＋衣装）」33,000円（税込）、https://onet.co.jp/service/qa/ 〈入会に必要な書類は何ですか？〉（写真）
// ・ムスベル https://www.musbell.co.jp/faq/ 〈書類は必ず提出しないといけませんか？〉（写真1枚）
// ・記載を確認できなかったもの：パートナーエージェント https://www.p-a.jp/visitor/questions/ ・ https://www.p-a.jp/option/ （オプションに「黄金比メイク レッスン＆お見合い写真」の案内のみ。写真の規定・料金は公開ページで確認できず）、
//   ツヴァイ https://www.zwei.com/qa/ ・ https://www.zwei.com/price/ （curl は403、headless で取得。写真の規定の記載は確認できず）、IBJメンバーズ https://www.loungemembers.com/faq ・/flow ・/price（写真の規定の記載は確認できず）
// 【写真スタジオの料金（男性向け・お見合い写真）】いずれも各スタジオの公式ページ。金額は表示どおり。
// ・スターメーカースタジオ https://www.starmaker.jp/konkatsu2 「※価格はすべて撮影料、税込み表示」撮影のみ基本プラン 1カット4,000円／2カット7,500円、
//   おすすめメンズプラン（データ＋メンズメイク＋メンズヘアセット＋画像好印象仕上げ）1カット8,500円／2カット12,500円
// ・スタジオ728 https://studio728.jp/menu/marriage/ 婚活ライトパック（1カット・ヘアメイクなし）9,900円／（ヘア＆ポイントメイク付）15,400円、
//   婚活スタンダードパック（2カット）14,300円／（ヘア＆ポイントメイク付）19,800円（いずれも税込）
// ・フォトスタジオセルフィット https://www.studioselfit.com/menu/miai/ 男性用プラン 婚活プラン1ポーズ 15,700円（税込）土日祝+1,500円。
//   内容（料金表の画像 icon_profile-plan_m_sp_2602.png で確認）：撮影1ポーズ＋写真映えお直しヘア＆メイク＋データ1カット（2400×1800px）またはL判1枚＋好印象修整＋3大保証
// ・メイクアップサロン アガール https://agirlbeauty.com/photo-mens クイックフォトプラン11,000円（約15分・ヘアメイク不要・全データ）、
//   黄金比メイク&フォトプラン22,000円（約60分・ナチュラルメイク＋ヘアセット、眉カット付）。税込・税抜の表記は確認できず。男性ページにデータ枚数の記載なし
// ・スタジオマリオ https://www.studio-mario.jp/event/profile/ スピードプレミアムプラン8,800円（税込・画像データ3枚＋L版プリント3枚）、スピードプラン5,500円（税込・L版2枚）、
//   好印象レタッチ1画像1,650円（税込）。「スタジオではヘアメイク等は行っておりません」
// ・マッチングフォト https://matching-photo.com/ スタンダードプラン10,800円（撮影45分・納品35枚）。マッチングアプリ用の屋外撮影サービス。税表記・ヘアメイクの有無は確認できず
// 【当サイトによる集計】
// ・「ヘアメイク付き男性プランの最安（データ1カットまたは最少データのプラン）」＝スターメーカー8,500／スタジオ728 15,400／セルフィット15,700（平日）／アガール22,000 → 8,500〜22,000円。
//   中央値は 4件の中央2件 (15,400+15,700)/2 = 15,550円。
// ・「ヘアメイクなしでデータを受け取れる最安プラン」＝スターメーカー4,000／スタジオマリオ8,800／スタジオ728 9,900／アガール11,000 → 4,000〜11,000円。
//   マッチングフォトはヘアメイクの有無を確認できなかったため集計から除外。オーネットは相談所のオプション（衣装レンタル込み）のため集計から除外。
// ・表の「10件」は ruleRows の件数。撮影時期を数字で示していたのは P!っと縁結び（3か月以内）とリングベル（手元写真は利用開始後1か月以内に撮影）の2件、
//   加工の範囲を示していたのは IBJ の1件、スタジオ・プロの撮影を推奨・依頼していたのは IBJ・リングベル・エン婚活・naco-do の4件（当サイトが数えた値）。行を変えたら本文の数も直す。
// ・日本仲人連盟（NNR）会員向け手引き（男性用PDF）https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf 〈プロフィール写真に近い印象でお会いできるよう心がけましょう〉、NG行動「写真と違うと指摘する」（FAQで引用）

const CHECKED = "2026年12月14日";
const IBJ_ARTICLE_URL = "https://www.ibjapan.com/marriage/p_5834/";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile";
const IBJ_STUDIO_URL = "https://www.ibjapan.com/photostudio/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_FLOW_URL = "https://ringbell-marriage.com/flow";
const NACODO_URL = "https://naco-do.com/question/";

type RuleRow = {
  name: string;
  studio: string;
  count: string;
  timing: string;
  edit: string;
  fee: string;
  doc: string;
  url: string;
};

const ruleRows: RuleRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    studio: "推奨（「自撮りよりスタジオ撮影がおすすめ」）。必須とする記載は確認できず",
    count: "メイン写真2枚＋サブ写真（カジュアル写真）最大3枚の計5枚まで掲載可",
    timing: "「最近撮影したもの」を掲載することが重要と案内。具体的な期間は確認できず",
    edit: "肌のトーンを自然に整える程度は可。顔のかたちや目の大きさなど、印象を大きく変える加工は避ける",
    fee: "提携フォトスタジオの会員専用優待プランを案内。予約は所属相談所経由、料金はスタジオで支払い",
    doc: "婚活写真の記事、提携フォトスタジオのご紹介",
    url: IBJ_ARTICLE_URL,
  },
  {
    name: "リングベル（IBJ加盟）",
    studio: "スタジオ・カメラマン撮影の写真で登録。自撮りやスマートフォンで撮影した写真は「ご遠慮いただいています」",
    count: "確認できず",
    timing: "手元の写真で始める場合は、利用開始後1か月以内に撮影した写真での登録を依頼",
    edit: "確認できず",
    fee: "撮影費用は実費。提携スタジオを特別料金で利用可（スターメーカースタジオ男性8,000円ほか）",
    doc: "よくある質問、成婚までの流れ",
    url: RINGBELL_FAQ_URL,
  },
  {
    name: "P!っと縁結び",
    studio: "確認できず",
    count: "入会時の提出書類として1枚以上",
    timing: "3か月以内に撮影したカラー写真",
    edit: "確認できず",
    fee: "確認できず",
    doc: "よくある質問〈誰でも入会できますか？〉",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
  },
  {
    name: "エン婚活エージェント",
    studio: "プロカメラマンが撮影した写真の利用を「強く推奨」。写真の公開は必須",
    count: "確認できず",
    timing: "確認できず",
    edit: "確認できず",
    fee: "料金に含まれない。写真撮影会は有料オプション（タメニー社〈パートナーエージェント〉の撮影会を有料入会後に予約可）",
    doc: "よくある質問 Q31・Q32・Q58",
    url: "https://en-konkatsu.com/faq/",
  },
  {
    name: "naco-do（ナコード）",
    studio: "プロカメラマンによる撮影を推奨。利用する検索システムでは「90%以上の男女」がスタジオやプロカメラマンの写真を利用と案内",
    count: "確認できず（複数人で写っている写真、頭の一部が見切れた写真などは設定できない場合あり）",
    timing: "確認できず",
    edit: "確認できず",
    fee: "入会金・月額利用料とは別に、写真撮影費用がかかる場合ありと案内。スタジオの紹介あり",
    doc: "よくある質問〈プロフィール写真に決まりはありますか？〉ほか",
    url: NACODO_URL,
  },
  {
    name: "サンマリエ",
    studio: "プロフィールフォト撮影をコースのサービスとして提供",
    count: "確認できず（カジュアル写真撮影はプレミアムセットのみ）",
    timing: "確認できず",
    edit: "確認できず",
    fee: "プロフィールフォト撮影は安心セット・プレミアムセットに含まれ、ベーシックサポートには含まれない",
    doc: "料金コース・割引制度〈料金表・コース内容〉",
    url: "https://www.sunmarie.co.jp/price/",
  },
  {
    name: "オーネット",
    studio: "確認できず（入会時の提出書類に「写真」）",
    count: "確認できず",
    timing: "確認できず",
    edit: "確認できず",
    fee: "有料オプション「プロフィールフォト（ヘアメイク＋衣装）」33,000円（税込・男女対象。衣装レンタル、スタジオでのヘアセット・ポイントメイク付き撮影、写真登録）",
    doc: "自分磨きサービス、よくある質問",
    url: "https://onet.co.jp/service/entry/option/",
  },
  {
    name: "ムスベル",
    studio: "確認できず",
    count: "入会時の提出書類として1枚",
    timing: "確認できず",
    edit: "確認できず",
    fee: "確認できず",
    doc: "よくあるご質問〈書類は必ず提出しないといけませんか？〉",
    url: "https://www.musbell.co.jp/faq/",
  },
  {
    name: "パートナーエージェント",
    studio: "確認できず（オプションページに「黄金比メイク レッスン＆お見合い写真」の案内あり）",
    count: "確認できず",
    timing: "確認できず",
    edit: "確認できず",
    fee: "確認できず",
    doc: "オプションサービス、Q&A",
    url: "https://www.p-a.jp/option/",
  },
  {
    name: "ツヴァイ",
    studio: "確認できず",
    count: "確認できず",
    timing: "確認できず",
    edit: "確認できず",
    fee: "確認できず",
    doc: "よくあるご質問、料金・プラン",
    url: "https://www.zwei.com/qa/",
  },
];

type PriceRow = {
  studio: string;
  area: string;
  plan: string;
  price: string;
  hairmake: string;
  data: string;
  note: string;
  url: string;
};

const priceRows: PriceRow[] = [
  {
    studio: "スターメーカースタジオ",
    area: "新宿・渋谷・心斎橋",
    plan: "撮影のみ基本プラン（男女共通）",
    price: "1カット4,000円／2カット7,500円（税込）",
    hairmake: "なし",
    data: "JPEGデータ（またはプリント）",
    note: "IBJ提携フォトスタジオ一覧に掲載",
    url: "https://www.starmaker.jp/konkatsu2",
  },
  {
    studio: "スターメーカースタジオ",
    area: "新宿・渋谷・心斎橋",
    plan: "おすすめメンズプラン",
    price: "1カット8,500円／2カット12,500円（税込）",
    hairmake: "メンズメイク＋ヘアセット（眉カットなし）",
    data: "JPEGデータ・画像好印象仕上げ付き",
    note: "心斎橋店のみネクタイ・グレージャケットの無料貸出あり",
    url: "https://www.starmaker.jp/konkatsu2",
  },
  {
    studio: "スタジオ728",
    area: "全国（関東・関西・名古屋・九州ほか）",
    plan: "婚活ライトパック／同（ヘア＆ポイントメイク付）",
    price: "9,900円／15,400円（税込）",
    hairmake: "なし／あり",
    data: "高画質データ1カット・フォトレタッチ付き",
    note: "2カットのスタンダードパックは14,300円／19,800円（税込）。IBJ提携フォトスタジオ一覧に掲載",
    url: "https://studio728.jp/menu/marriage/",
  },
  {
    studio: "フォトスタジオセルフィット",
    area: "大阪梅田・あべの・京都四条烏丸・名古屋栄・東京新宿・東京八重洲口",
    plan: "男性用プラン 婚活プラン1ポーズ（約1時間）",
    price: "15,700円（税込）。土日祝は1,500円（税込）加算",
    hairmake: "写真映えお直しヘア＆メイク",
    data: "データ1カットまたはL判1枚・修整付き",
    note: "返金・再撮影・再修整の保証あり（条件つき）。IBJ提携フォトスタジオ一覧に掲載",
    url: "https://www.studioselfit.com/menu/miai/",
  },
  {
    studio: "メイクアップサロン アガール",
    area: "東京・外苑前",
    plan: "クイックフォトプラン／黄金比メイク&フォトプラン",
    price: "11,000円／22,000円（税込・税抜の表記は確認できず）",
    hairmake: "なし／ナチュラルメイク＋ヘアセット・眉カット付き",
    data: "クイックは全データ。黄金比メイク&フォトは男性向けページにデータ数の記載なし",
    note: "IBJ提携フォトスタジオ一覧に掲載",
    url: "https://agirlbeauty.com/photo-mens",
  },
  {
    studio: "スタジオマリオ",
    area: "全国（受け取りはカメラのキタムラ）",
    plan: "スピードプレミアムプラン",
    price: "8,800円（税込）",
    hairmake: "なし（スタジオではヘアメイクを行っていない）",
    data: "画像データ3枚＋L版プリント3枚",
    note: "好印象レタッチは1画像1,650円（税込）。L版2枚のスピードプランは5,500円（税込）",
    url: "https://www.studio-mario.jp/event/profile/",
  },
  {
    studio: "マッチングフォト",
    area: "全国（屋外撮影）",
    plan: "スタンダードプラン",
    price: "10,800円（税込・税抜の表記は確認できず）",
    hairmake: "確認できず",
    data: "撮影45分・納品35枚",
    note: "マッチングアプリ用の撮影サービス。リングベルが提携先として「リングベル特別プラン（10,800円〜）」を案内",
    url: "https://matching-photo.com/",
  },
];

export const metadata: Metadata = {
  title: "お見合い写真（男性）の決まりと撮影料金｜結婚相談所・連盟10件の規定と写真スタジオ6社の男性プランを比較",
  description:
    "男性のお見合い写真について、IBJ・naco-do・サンマリエなど結婚相談所・連盟10件の公式ページで撮影時期・加工・費用の決まりを確認し、写真スタジオ6社の男性向けプランの料金（ヘアメイク・データ数）を比較しました。",
  alternates: { canonical: "/knowledge/omiai-shashin-dansei/" },
};

const faqs = [
  {
    q: "結婚相談所のお見合い写真は、スタジオで撮影しなければいけませんか？",
    a: "当サイトが2026年12月14日に確認した範囲では、スタジオ撮影を必須と明記した連盟・相談所の公開ページはありませんでした。ただし、IBJは「自撮りよりスタジオ撮影がおすすめ」と案内し、エン婚活エージェントはプロカメラマンが撮影した写真の利用を「強く推奨」しています。IBJ加盟のリングベルは、自撮りやスマートフォンで撮影した写真は「ご遠慮いただいています」と記載しています。入会する相談所の扱いを事前にご確認ください。",
  },
  {
    q: "男性のお見合い写真の撮影料金はいくらですか？",
    a: "当サイトが確認した写真スタジオの公式料金では、ヘアメイク付きの男性向けプラン（データ1カット相当）は8,500円〜22,000円、4件の中央値は15,550円でした（当サイトによる計算）。ヘアメイクなしでデータを受け取れるプランは4,000円〜11,000円でした。土日祝の加算やデータの追加、レタッチで金額が変わるため、予約前に各スタジオでご確認ください。",
  },
  {
    q: "お見合い写真は加工してもよいですか？",
    a: "IBJは、肌のトーンを自然に整える程度の加工は構わないとしつつ、顔のかたちや目の大きさを変えるなど、顔の印象を大きく変える加工は避けるよう案内しています。日本仲人連盟（NNR）の会員向け手引きは、お見合い当日に「写真と違うと指摘する」ことをNG行動に挙げ、プロフィール写真に近い印象で会うよう求めています。その他の相談所については、加工の範囲を定めた公開ページを確認できませんでした。",
  },
  {
    q: "男性のお見合い写真の服装はスーツでなければいけませんか？",
    a: "naco-doは、婚活写真のマナーとして男性はスーツにジャケット、ネクタイでの撮影を依頼しています。リングベルは、男性はスーツやジャケパンを選ぶ方が多いと記載しています。IBJは、メイン写真はフォーマルな服装で正面から撮影した写真と説明しています。スーツを必須とする規定かどうかは相談所によって異なるため、担当者にご確認ください。",
  },
  {
    q: "写真は何か月ごとに撮り直すべきですか？",
    a: "撮影時期を数字で示していたのは、P!っと縁結び（入会時に3か月以内に撮影したカラー写真）と、リングベル（手元の写真で始めた場合は利用開始後1か月以内に撮影した写真で登録）の2件でした。IBJは「最近撮影したもの」を掲載することが重要と案内しています。活動中に何か月ごとに更新すべきかを定めた公開ページは確認できませんでした。",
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
  headline: "お見合い写真（男性）の決まりと撮影料金｜結婚相談所・連盟10件の規定と写真スタジオ6社の男性プランを比較",
  description: "男性のお見合い写真について、結婚相談所・連盟の公式ページに記載された撮影方法・枚数・撮影時期・加工・費用の扱いと、写真スタジオの男性向けプランの料金を比較しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-shashin-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "男性のお見合い写真", item: "https://mu-su-bi-ba.com/knowledge/omiai-shashin-dansei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeOmiaiShashinDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "男性のお見合い写真" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合い写真（男性）の決まりと撮影料金｜結婚相談所・連盟10件の規定と写真スタジオ6社の男性プランを比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（記載は同日に各連盟・結婚相談所の公式サイトのよくある質問・料金ページ・自社記事と、各写真スタジオの公式料金ページで確認。件数・料金の範囲・中央値は当サイトによる集計）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />男性のお見合い写真は、スタジオやプロの撮影を推奨・依頼する相談所があり、ヘアメイク付きの撮影料金は1万5千円前後が目安です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは「自撮りよりスタジオ撮影がおすすめ」と案内し、エン婚活エージェントはプロカメラマンが撮影した写真を<strong>「強く推奨」</strong>しています。IBJ加盟のリングベルは自撮りやスマートフォンの写真を「ご遠慮いただいています」と記載し、naco-doもプロカメラマンによる撮影をすすめています。確認した<strong>10件</strong>のうちこの4件がスタジオ・プロの撮影に触れていましたが、スタジオ撮影を必須と明記した公開ページはありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>撮影時期を数字で示していたのは、P!っと縁結び（<strong>3か月以内</strong>）とリングベル（手元の写真で始めた場合は<strong>利用開始後1か月以内</strong>に撮影）の2件です。加工の範囲を示していたのはIBJの1件で、肌のトーンを整える程度は可、顔の印象を大きく変える加工は避けるよう案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>写真スタジオの公式料金では、ヘアメイク付きの男性向けプラン（データ1カット相当）は<strong>8,500円〜22,000円</strong>（4件の中央値15,550円）、ヘアメイクなしは<strong>4,000円〜11,000円</strong>でした（当サイトによる集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>服装は、naco-doが<strong>スーツにジャケット、ネクタイ</strong>での撮影をマナーとして依頼しています。リングベルは、男性はスーツやジャケパンを選ぶ方が多いと記載しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所・連盟ごとのお見合い写真の決まり</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟・結婚相談所の公開ページで、プロフィール（お見合い）写真の撮影方法・枚数・撮影時期・加工・費用の扱いを確認し、記載の内容のまま整理しました。「確認できず」は、公開ページに記載が見当たらなかったことを示します。会員向けの資料や担当者の説明で定めている可能性があるため、「決まりがない」という意味ではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>スタジオ・プロの撮影</th><th className={th}>写真の点数</th><th className={th}>撮影時期・更新</th><th className={th}>加工</th><th className={th}>撮影費用の扱い</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {ruleRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.studio}</td><td className={td}>{r.count}</td><td className={td}>{r.timing}</td><td className={td}>{r.edit}</td><td className={td}>{r.fee}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「日本結婚相談所連盟」はIBJが運営する連盟の名称のため、表ではIBJと同じ行にまとめています。IBJの婚活写真の記事は投稿日が2019年3月29日と表示されていますが、写真の枚数（計5枚）と加工の目安は{CHECKED}時点の同ページの記載です。IBJの公式サイトには提携フォトスタジオの一覧があり、当サイトが数えたところ、掲載枠は関東22・関西9など全国で<strong>45件</strong>でした（同じチェーンの複数掲載を含みます）。提携スタジオの予約は所属する相談所を通して行い、料金はスタジオで支払う流れと案内されています。
            </p>
            <p>
              サンマリエは、プロフィールフォト撮影を安心セット・プレミアムセットに含めており、料金に撮影費用が含まれるコースがある点で、確認した中では例外的でした。オーネットは、ヘアメイクと衣装レンタルを含む撮影を33,000円（税込）の有料オプションとして案内しています。
            </p>
            <p>
              パートナーエージェントとツヴァイは、よくある質問・料金ページなどを確認しましたが、写真の規定の記載を確認できませんでした。ツヴァイの公式サイトは通常の取得方法では応答がなく、ブラウザで表示した内容を確認しています。各連盟の違いは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={IBJ_STUDIO_URL} {...ext}>IBJ「提携フォトスタジオのご紹介」</a>、<a href={RINGBELL_FLOW_URL} {...ext}>リングベル「成婚までの流れ」</a>、<a href="https://www.p-a.jp/visitor/questions/" {...ext}>パートナーエージェント Q&amp;A</a>、<a href="https://www.zwei.com/price/" {...ext}>ツヴァイ 料金・プラン</a>（いずれも{CHECKED}確認）。naco-doのよくある質問とツヴァイのページはJavaScriptで表示されるため、ブラウザで表示した内容を確認しました。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">男性向けお見合い写真の撮影料金（写真スタジオの公式料金）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>IBJの提携フォトスタジオ一覧に掲載されているスタジオ、結婚相談所が提携先として案内しているスタジオ、全国チェーンの写真館について、公式サイトに掲載されているお見合い写真・婚活写真の男性向けプランの料金を確認しました。金額は各スタジオの表示どおりで、当サイトが推測で補った値はありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>スタジオ</th><th className={th}>地域</th><th className={th}>プラン</th><th className={th}>料金</th><th className={th}>ヘアメイク</th><th className={th}>データ・仕上げ</th><th className={th}>備考</th></tr></thead>
                <tbody>
                  {priceRows.map((r) => (
                    <tr key={r.studio + r.plan} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={r.url} {...ext}>{r.studio}</a></td><td className={td}>{r.area}</td><td className={td}>{r.plan}</td><td className={td}>{r.price}</td><td className={td}>{r.hairmake}</td><td className={td}>{r.data}</td><td className={td}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ヘアメイク付きの男性向けプランのうち、データ1カット（または最少のデータ数）のプランを比べると、スターメーカースタジオ8,500円、スタジオ728の15,400円、セルフィット15,700円（平日）、アガール22,000円で、範囲は8,500円〜22,000円、4件の中央値は15,550円でした。ヘアメイクなしでデータを受け取れるプランは、スターメーカースタジオ4,000円、スタジオマリオ8,800円、スタジオ728の9,900円、アガール11,000円で、範囲は4,000円〜11,000円でした。マッチングフォトはヘアメイクの有無を確認できなかったため、オーネットは相談所のオプション（衣装レンタルを含む）のため、いずれも集計から除いています。
            </p>
            <p>
              データの点数はプランによって1カットから全データまで差があります。IBJではメイン写真2枚とサブ写真3枚の計5枚まで掲載できるため、複数枚を用意したい場合は2カット以上のプランやデータ追加の料金もあわせてご確認ください。また、結婚相談所経由で予約すると提携価格が適用される場合があります（リングベルはスターメーカースタジオの男性向け特別プランを8,000円と案内）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各スタジオ公式ページ、<a href={RINGBELL_FLOW_URL} {...ext}>リングベル「成婚までの流れ」〈提携スタジオの紹介〉</a>、<a href="https://onet.co.jp/service/entry/option/" {...ext}>オーネット「自分磨きサービス」</a>（いずれも{CHECKED}確認）。範囲・中央値は当サイトが計算した値です。セルフィットのプラン内容は料金表の画像で確認しました。料金は変更されることがあるため、予約前に各スタジオでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">服装について公式に書かれていること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>男性のお見合い写真の服装について、連盟・相談所と写真スタジオの公式ページには次の記載があります。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>naco-doは「婚活写真のマナーとして、男性はスーツにジャケット、ネクタイ」での撮影を依頼しています。</li>
              <li>リングベルは、フォーマルな服装で撮影した写真で登録しているとし、男性はスーツやジャケパンを選ぶ方が多いと記載しています。</li>
              <li>IBJは、メイン写真を「フォーマルな服装で正面の姿を撮影した写真」、サブ写真を趣味やライフスタイルを伝える自由度の高い写真と説明しています。同じ記事の男性向けの項目では、アイロンをかけて襟元を整えた服装と、肩幅に合ったサイズ感を挙げています。</li>
              <li>セルフィットは、男性に対して暗い色味のネクタイを避けること、体のサイズに合ったスーツを選ぶことを案内し、ネクタイの無料レンタルを用意しています。</li>
              <li>アガールは「ジャケットスタイルが無難」と案内しています。スターメーカースタジオは心斎橋店のみネクタイ・グレージャケットを無料で貸し出しています。</li>
            </ul>
            <p>
              スーツやネクタイを必須とする規定として明記していたのは、確認した範囲ではnaco-doのマナーとしての依頼のみでした。メイン写真はスーツやジャケットを着用し、サブ写真で普段の雰囲気を伝える使い分けは、IBJの説明とも一致します。お見合い当日のお茶代の扱いは<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代は割り勘か</Link>、お見合い後の返事のルールは<Link href="/knowledge/omiai-kekka/" className="text-[#A08447] underline">お見合いの結果はいつ届くか</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NACODO_URL} {...ext}>naco-do よくある質問</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル よくある質問</a>、<a href={IBJ_ARTICLE_URL} {...ext}>IBJ「結婚相談所で婚活写真が重要な理由とスタジオ撮影がおすすめな理由」</a>、<a href="https://www.studioselfit.com/menu/miai/" {...ext}>セルフィット お見合い〝婚活〟写真</a>、<a href="https://agirlbeauty.com/photo-mens" {...ext}>アガール 男性のお見合い写真</a>、<a href="https://www.starmaker.jp/konkatsu2" {...ext}>スターメーカースタジオ 婚活写真</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前と撮影前に相談所で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の無料相談や撮影の予約前に、次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>スタジオやプロカメラマンによる撮影が必須か、手元の写真やスマートフォンの写真で登録できるか</li>
              <li>写真の撮影時期の決まり（何か月以内に撮影したものか）と、活動中の更新の目安</li>
              <li>加工・レタッチがどこまで認められるか</li>
              <li>撮影費用が入会金・初期費用に含まれるか、提携スタジオの割引価格があるか</li>
              <li>掲載できる写真の枚数と、サブ写真（カジュアル写真）の扱い</li>
            </ul>
            <p>
              撮影費用は、入会金・月会費・成婚料とは別にかかる相談所が多いため、活動全体の費用は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>のページとあわせてご確認ください。写真の準備が入会から活動開始までのどの段階にあたるかは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>で紹介しています。プロフィールに記載する身長と婚活の関係は<Link href="/knowledge/shincho/" className="text-[#A08447] underline">身長と婚活</Link>のページで統計をもとに整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、写真の規定・料金は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konkatsu-shashin-josei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活写真の女性の服装</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/shincho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">身長と婚活</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/omiai-temiyage/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの手土産</Link>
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

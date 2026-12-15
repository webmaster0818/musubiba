import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 婚活写真（結婚相談所のプロフィール写真・お見合い写真）の女性の服装について、結婚相談所・連盟と写真スタジオの公式ページを
// 2026-12-15 に当サイトが直接取得し、原文を確認したものだけを表にした（推測で埋めていない）。統計表（e-Stat）は使用していない。
// 取得した原本：/tmp/kw1215e-mu/konkatsu-shashin-josei/raw/（ファイル名を各行の末尾に記載）
// 【結婚相談所・連盟 9件】
// ・IBJ https://www.ibjapan.com/marriage/p_5834/ 〈女性の場合・服装〉（投稿日 2019/03/29）… ibj5834.html
// ・ツヴァイ https://www.zwei.com/blog/kts019 、https://www.zwei.com/times/kts876 （curl は403のため headless で取得）… zw019.h.html / zw876.h.html
// ・サンマリエ https://www.sunmarie.co.jp/blog/konkatsu-blog-190609-1/ （最終更新日 2026/11/6）… sunphoto.html
// ・オーネット https://onet.co.jp/marriage_column/4749/ （2026年7月30日更新）… onet4749.html ／ 料金 https://onet.co.jp/service/entry/option/ … onet.html
// ・パートナーエージェント https://www.p-a.jp/word/2023/01-02/ 、https://www.p-a.jp/word/2020/06-07/ … pa23.html / pa20.html
// ・ムスベル https://www.musbell.co.jp/blog/omiai-syasin/ （2023.02.24）… mus.html
// ・エン婚活エージェント https://en-konkatsu.com/column/35665/ … en35665.html
// ・naco-do https://naco-do.com/blog/marriage_agency/konkatsu-profile-photo-women-tips/ （最終更新日 2026年3月24日）… nacoj.html
//   https://naco-do.com/question/ 〈プロフィール写真に決まりはありますか？〉（headless）… naco.h.html
// ・リングベル https://ringbell-marriage.com/column/konkatsu_column/31 〈女性の写真撮影ポイント〉… ring31.html ／ https://ringbell-marriage.com/faq … ringfaq.html ／ https://ringbell-marriage.com/flow … ringflow.html
// 【写真スタジオ 7件】
// ・スタジオ728 https://studio728.jp/menu/marriage/ 〈婚活写真のファッションガイド〉… s728.html ／ https://studio728.jp/blog/285795/ （2026.08.27）… s728b1.html ／ https://studio728.jp/faq/ … s728faq.html
// ・セルフィット https://www.studioselfit.com/menu/miai/ 〈女性のお客様へ〉… selfit.html ／ https://blog.studioselfit.com/profile/matchmaking-photo-231106/ … selfb.html
// ・アガール https://agirlbeauty.com/qa … agirlqa.html ／ https://agirlbeauty.com/photo … agirlphoto.html
// ・スタジオインディ https://konkatsu.studioindi.jp/blog/one-piece-dress/ … indi1p.html ／ /blog/clothes/ … indicl.html ／ /blog/cloths_ladies40s/ … indi40.html ／ 料金 https://konkatsu.studioindi.jp/ … indik.html
// ・スタジオマリオ 事前準備シート(女性) https://www.studio-mario.jp/campaign/profile/assets/docs/flow_female_2509.pdf （文字が画像のため目視で確認）… mario_f.pdf ／ 料金 https://www.studio-mario.jp/event/profile/ … mario.html ／ https://www.studio-mario.jp/service/qa/ … marioqa.html
// ・NICEPIC!原宿店 https://nicepic.jp/menu/marriage … nice.html
// ・タクミジュン https://takumi-jun.com/matchmaking-photo … takumi.html
// 【料金のみ】銀座シルキア https://silkia.jp/service/marriage.html … silkia.html ／ https://silkia.jp/qa.html … silkqa.html
//   スターメーカースタジオ https://www.starmaker.jp/konkatsu2 … starmaker.html ／ https://www.starmaker.jp/costumerental … starrent.html
//   セルフィットの女性プランの内容は料金表の画像 icon_profile-plan_w_sp_2602.png で確認 … selfit_w.png
// 【お見合い当日の服装】日本仲人連盟（NNR）女性用手引き https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf … nnr_female.pdf （写真の記載ではないため16件に含めない）
// 【集計方法】guideRows の tags を項目ごとに数えた（count 関数で自動計算。行を変えれば本文の数も変わる。title・description の「16件」「9社」だけは手で直す）。
//   dress=ワンピースを挙げる／bright=明るい色・淡い色・パステルカラーを勧める／dark=黒・紺など暗い色（全身黒を含む）を避ける、または注意を促す／
//   skin=露出の多い服を避ける／length=丈を具体的な長さで示す／pattern=柄に触れる／allseason=通年で使える服・季節感の強い服を避ける／
//   acc=控えめ・小ぶりなアクセサリーを勧める／natural=ナチュラルメイク・自然なメイクを勧める／bold=普段より少しはっきりしたメイクを勧める／age=年代を数字で区切って服装を示す
// 【料金の集計】ヘアメイク込み・データ込みの最安プラン7件：9,500／15,000／15,400／17,980／18,700／21,780／22,000 → 中央値（4番目）17,980円。
//   タクミジュンはデータが別料金（全データ9,900円）、マリオはヘアメイクなし、オーネットは相談所のオプションのため除外。

const CHECKED = "2026年12月15日";

type Tag = "dress" | "bright" | "dark" | "skin" | "length" | "pattern" | "allseason" | "acc" | "natural" | "bold" | "age";

type GuideRow = {
  name: string;
  kind: "相談所・連盟" | "写真スタジオ";
  shape: string;
  color: string;
  length: string;
  pattern: string;
  season: string;
  accessory: string;
  makeup: string;
  tags: Tag[];
  docs: { label: string; url: string }[];
};

const NA = "記載を確認できず";

const guideRows: GuideRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    kind: "相談所・連盟",
    shape: NA,
    color: "パステルカラーや淡いトーン",
    length: NA,
    pattern: NA,
    season: "服装の記載は確認できず（背景は季節を感じさせるものを推奨）",
    accessory: "シンプルなネックレスやピアスなど、控えめで上品なもの",
    makeup: NA,
    tags: ["bright", "acc"],
    docs: [{ label: "婚活写真の記事", url: "https://www.ibjapan.com/marriage/p_5834/" }],
  },
  {
    name: "ツヴァイ",
    kind: "相談所・連盟",
    shape: "ワンピース、またはブラウス・ニットとスカート。きれいめなパンツも可",
    color: "白・ベージュ・淡いピンク・水色など。黒や濃紺は暗く見えやすいため、顔周りに明るい色を足す",
    length: "膝丈、膝が隠れる程度。ミニ丈と胸元の大きな開きは避ける",
    pattern: "小花柄は可（大きすぎないもの）。派手な柄物は避ける",
    season: "季節を問わず使えるもの。例は七分袖のワンピースやブラウス",
    accessory: "一粒パール、小ぶりなピアス・イヤリングなどシンプルなもの",
    makeup: "普段より少しだけしっかりめ。ラメや色の強いアイシャドウは控えめに",
    tags: ["dress", "bright", "dark", "skin", "length", "pattern", "allseason", "acc", "bold", "age"],
    docs: [
      { label: "服装の記事", url: "https://www.zwei.com/blog/kts019" },
      { label: "女性の写真の記事", url: "https://www.zwei.com/times/kts876" },
    ],
  },
  {
    name: "サンマリエ",
    kind: "相談所・連盟",
    shape: "ワンピースやブラウス、フレアスカート",
    color: "明るく柔らかな色。黒一色は避ける",
    length: "長さの記載は確認できず。露出が多いものは避ける",
    pattern: NA,
    season: "服選びの記載は確認できず（写真の服装と現在の季節感が大きくずれたときを撮り直しの目安に挙げる）",
    accessory: "パールなど控えめなもの",
    makeup: "清潔感と血色感を意識。ヘアメイクが付かない場合は普段より少しはっきりと",
    tags: ["dress", "bright", "dark", "skin", "acc", "bold"],
    docs: [{ label: "写真完全ガイド", url: "https://www.sunmarie.co.jp/blog/konkatsu-blog-190609-1/" }],
  },
  {
    name: "オーネット",
    kind: "相談所・連盟",
    shape: "シンプルで適度に体のラインが出るワンピース、ジャケットとスカートのセットアップ",
    color: "パーソナルカラーに合った色",
    length: "長さの記載は確認できず。露出が多すぎないよう、丈や胸元に注意",
    pattern: NA,
    season: NA,
    accessory: "控えめに",
    makeup: "ナチュラルメイク",
    tags: ["dress", "skin", "acc", "natural"],
    docs: [{ label: "プロフィール写真の記事", url: "https://onet.co.jp/marriage_column/4749/" }],
  },
  {
    name: "パートナーエージェント",
    kind: "相談所・連盟",
    shape: "ワンピース、ブラウスとスカート、セットアップスーツ。パンツも可（ラフすぎ・堅すぎは避ける）",
    color: "淡い色や明るい色。白のトップス、アイボリー、ベージュ、ピンクなど",
    length: "長さの記載は確認できず。胸元・足・肩の露出と、無理なミニスカートは避ける",
    pattern: NA,
    season: NA,
    accessory: "華奢で主張しすぎないもの、小ぶりのもの。有名ブランドのものは避ける",
    makeup: "ナチュラルメイク。厚塗りやつけまつげは避ける",
    tags: ["dress", "bright", "skin", "acc", "natural"],
    docs: [
      { label: "2023年の記事", url: "https://www.p-a.jp/word/2023/01-02/" },
      { label: "2020年の記事", url: "https://www.p-a.jp/word/2020/06-07/" },
    ],
  },
  {
    name: "ムスベル",
    kind: "相談所・連盟",
    shape: "明るめのワンピース。パンツも可だが、スカートやワンピースの写真も撮っておく",
    color: "ソフトなパステルカラー。赤や紫などの原色は選ばない",
    length: "ミディアム丈やひざ下。ミニスカートは控える",
    pattern: NA,
    season: NA,
    accessory: "控えめで清楚なもの",
    makeup: "上品なナチュラルメイク",
    tags: ["dress", "bright", "skin", "length", "acc", "natural"],
    docs: [{ label: "お見合い写真の記事", url: "https://www.musbell.co.jp/blog/omiai-syasin/" }],
  },
  {
    name: "エン婚活エージェント",
    kind: "相談所・連盟",
    shape: "ワンピース、またはブラウスとスカート",
    color: "ほどよく明るいパステルカラー。派手な色は避ける",
    length: "長さの記載は確認できず。短すぎるスカート、胸元や肩の露出は避ける",
    pattern: "小花柄は可。派手な柄は避ける",
    season: NA,
    accessory: NA,
    makeup: "ナチュラルメイク",
    tags: ["dress", "bright", "skin", "pattern", "natural"],
    docs: [{ label: "写真のコツの記事", url: "https://en-konkatsu.com/column/35665/" }],
  },
  {
    name: "naco-do（ナコード）",
    kind: "相談所・連盟",
    shape: "ブラウス、カーディガン、ワンピースなど",
    color: "明るいパステルカラーや白、ベージュ。全身黒は避ける",
    length: "長さの記載は確認できず。首元が開きすぎないもの、露出しすぎないもの",
    pattern: "派手すぎる柄物は避ける",
    season: "撮影時期の季節感を意識。真冬に薄着など、季節を限定しすぎる服は避ける",
    accessory: NA,
    makeup: "ナチュラルで、写真映えする華やかさのあるメイク",
    tags: ["dress", "bright", "dark", "skin", "pattern", "natural"],
    docs: [
      { label: "女性の写真の記事", url: "https://naco-do.com/blog/marriage_agency/konkatsu-profile-photo-women-tips/" },
      { label: "よくある質問", url: "https://naco-do.com/question/" },
    ],
  },
  {
    name: "リングベル（IBJ加盟）",
    kind: "相談所・連盟",
    shape: "定番はワンピース。苦手な場合はスカートとトップスでも可",
    color: "パーソナルカラーを取り入れる。「まっ黒の服」は避ける",
    length: NA,
    pattern: NA,
    season: NA,
    accessory: NA,
    makeup: "ナチュラルに仕上げる",
    tags: ["dress", "dark", "natural"],
    docs: [
      { label: "コラム", url: "https://ringbell-marriage.com/column/konkatsu_column/31" },
      { label: "よくある質問", url: "https://ringbell-marriage.com/faq" },
    ],
  },
  {
    name: "スタジオ728",
    kind: "写真スタジオ",
    shape: "ワンピースやブラウス、スカート。首周りがすっきりし、ウエストラインがきれいに見えるもの",
    color: "白・ベージュ・淡いピンク・水色など。黒や原色系は暗い印象、怖い印象になる可能性",
    length: "膝丈くらい。露出の多い服は避ける",
    pattern: "派手な柄物は避ける",
    season: "季節感が出すぎる服は避け、春をイメージした服装",
    accessory: "大ぶりなもの、派手すぎるものでなければ可",
    makeup: "ナチュラルメイク。眉とリップで血色感を補う",
    tags: ["dress", "bright", "dark", "skin", "length", "pattern", "allseason", "acc", "natural"],
    docs: [
      { label: "婚活・お見合い写真", url: "https://studio728.jp/menu/marriage/" },
      { label: "撮り方ガイド", url: "https://studio728.jp/blog/285795/" },
    ],
  },
  {
    name: "フォトスタジオセルフィット",
    kind: "写真スタジオ",
    shape: "ワンピースが人気。上下が分かれる服は、トップスをスカートに入れられるもの。タートルネックは避ける",
    color: "明るい色やパステルカラー。黒・紺・茶は写真が重たい印象になることがある",
    length: "長さの記載は確認できず。露出度の高い服は避ける",
    pattern: NA,
    season: NA,
    accessory: "胸元が開いた服や無地の服では、ネックレス等の着用を推奨",
    makeup: "仕上がりの方向の記載は確認できず（プランは普段のメイクのお直し）",
    tags: ["dress", "bright", "dark", "skin"],
    docs: [
      { label: "お見合い〝婚活〟写真", url: "https://www.studioselfit.com/menu/miai/" },
      { label: "公式ブログ", url: "https://blog.studioselfit.com/profile/matchmaking-photo-231106/" },
    ],
  },
  {
    name: "メイクアップサロン アガール",
    kind: "写真スタジオ",
    shape: "ウエストがある程度フィットしたワンピース、またはブラウスとスカート。ジャケットやスーツは避けた方がよい",
    color: "白や明るいカラー、鮮やかな色。黒は避ける",
    length: NA,
    pattern: NA,
    season: NA,
    accessory: "選び方の記載は確認できず（事前の用意を案内。レンタルあり）",
    makeup: "顔立ちを分析し、撮影の光に合わせて濃さを調整",
    tags: ["dress", "bright", "dark"],
    docs: [
      { label: "よくある質問", url: "https://agirlbeauty.com/qa" },
      { label: "お見合い写真", url: "https://agirlbeauty.com/photo" },
    ],
  },
  {
    name: "スタジオインディ",
    kind: "写真スタジオ",
    shape: "年代を問わずワンピースが定番。ウエストマークのあるもの。上下が分かれる場合もスカートを推奨",
    color: "白やベーシックカラー、淡い色。50代の項目では黒・濃紺・深緑を重たい印象と説明",
    length: "ひざ下・ミモレ丈。脚や肩の露出は避ける",
    pattern: "大きすぎない柄",
    season: "30代の項目で、季節を問わず使える薄手のニットを案内",
    accessory: "小ぶりなネックレス、派手すぎないピアス。指輪は2つまで、左右の薬指は避ける",
    makeup: "確認した服装の記事には記載を確認できず",
    tags: ["dress", "bright", "dark", "skin", "length", "pattern", "allseason", "acc", "age"],
    docs: [
      { label: "ワンピースの記事", url: "https://konkatsu.studioindi.jp/blog/one-piece-dress/" },
      { label: "年代別の服装", url: "https://konkatsu.studioindi.jp/blog/clothes/" },
    ],
  },
  {
    name: "スタジオマリオ",
    kind: "写真スタジオ",
    shape: "ワンピースやアンサンブル。体型に合ったスーツも婚活向けの例に掲載",
    color: "年齢に応じて色を考慮（具体的な色の記載は確認できず）",
    length: "年齢に応じてスカート丈を考慮。露出が多いものは避ける",
    pattern: NA,
    season: NA,
    accessory: "スーツの場合、小物やアクセサリーで自分らしさを出すことを推奨",
    makeup: "ナチュラルメイクを基本に、普段より少しだけしっかりめ。赤系の華やかなリップは避ける",
    tags: ["dress", "skin", "natural", "bold"],
    docs: [{ label: "事前準備シート（女性・PDF）", url: "https://www.studio-mario.jp/campaign/profile/assets/docs/flow_female_2509.pdf" }],
  },
  {
    name: "NICEPIC!（原宿店）",
    kind: "写真スタジオ",
    shape: "ワンピース、ブラウス、きれいめなトップス。形や色を一律に決めず、本人の雰囲気に合わせる",
    color: "柔らかい色・明るい色",
    length: NA,
    pattern: NA,
    season: NA,
    accessory: NA,
    makeup: "濃いヘアメイクではなく、実際に会ったときの印象も考えて自然に整える",
    tags: ["dress", "bright", "natural"],
    docs: [{ label: "婚活プロフィール写真", url: "https://nicepic.jp/menu/marriage" }],
  },
  {
    name: "タクミジュン",
    kind: "写真スタジオ",
    shape: "ワンピースや、薄手のノースリーブ・ニットが多い。上半身の写真でも下に着る服を合わせる",
    color: NA,
    length: NA,
    pattern: NA,
    season: NA,
    accessory: NA,
    makeup: NA,
    tags: ["dress"],
    docs: [{ label: "婚活・お見合い写真", url: "https://takumi-jun.com/matchmaking-photo" }],
  },
];

const TOTAL = guideRows.length;
const count = (t: Tag) => guideRows.filter((r) => r.tags.includes(t)).length;
const countKind = (t: Tag, k: GuideRow["kind"]) => guideRows.filter((r) => r.kind === k && r.tags.includes(t)).length;
const AGENCIES = guideRows.filter((r) => r.kind === "相談所・連盟").length;
const STUDIOS = TOTAL - AGENCIES;

const tallyRows: { label: string; tag: Tag }[] = [
  { label: "ワンピースを挙げている", tag: "dress" },
  { label: "明るい色・淡い色・パステルカラーを勧めている", tag: "bright" },
  { label: "露出の多い服を避けるよう案内している", tag: "skin" },
  { label: "ナチュラルメイク・自然なメイクを勧めている", tag: "natural" },
  { label: "黒や紺など暗い色を避ける、または注意を促している", tag: "dark" },
  { label: "控えめ・小ぶりなアクセサリーを勧めている", tag: "acc" },
  { label: "柄について触れている", tag: "pattern" },
  { label: "スカートやワンピースの丈を具体的な長さで示している", tag: "length" },
  { label: "季節感の強い服を避ける、または通年で使える服を勧めている", tag: "allseason" },
  { label: "普段より少しはっきりしたメイクを勧めている", tag: "bold" },
  { label: "年代を数字で区切って服装を示している", tag: "age" },
];

const ageRows = [
  {
    age: "20代",
    zwei: "パステルカラーや柔らかな素材。淡いピンクのワンピース、白のブラウスとライトブルーのフレアスカート",
    indi: "白のブラウスとレース素材のスカート。丈は膝より下",
  },
  {
    age: "30代",
    zwei: "落ち着いた色使いに適度な華やかさ。ラベンダーの膝丈ワンピース、アイボリーのブラウスとネイビーのタイトスカート",
    indi: "薄手のニットと、ひざが隠れる丈のスカート。ストライプや小花柄も可",
  },
  {
    age: "40代",
    zwei: "（40代以上）上質感のある素材。くすみブルーのワンピース、アイボリーのブラウスとネイビーのスカートにライトベージュのジャケット",
    indi: "ベージュのワンピース。短い丈や派手な柄は避ける。40代向けの別記事では、膝丈とノースリーブも避け、短くてもミモレ丈までと案内。同じ記事のワンピースの項目では、白や明るいパステルカラーを避け、アースカラーを勧めている",
  },
  {
    age: "50代",
    zwei: "50代のみの記載は確認できず（40代以上としてまとめて案内）",
    indi: "ライトグレーなど明るい色のワンピース。丈はひざより長いもの、ウエストに切り替えのあるもの",
  },
];

const priceRows = [
  { studio: "スターメーカースタジオ", area: "新宿・渋谷・心斎橋", plan: "レディースセットプラン（ポイントメイク）／フルメイク レディースプラン", price: "1カット9,500円／12,000円（税込）", hairmake: "込み（ダウンスタイル。アップは500円加算）", data: "データ1カット", rental: "あり（心斎橋店のみ）。ワンピース1,500円、上下セット1,500円", url: "https://www.starmaker.jp/konkatsu2" },
  { studio: "NICEPIC!（原宿店）", area: "東京・原宿", plan: "プロフィールプラン（上半身のみ）", price: "15,000円（税込）", hairmake: "込み", data: "データ35枚", rental: "なし", url: "https://nicepic.jp/menu/marriage" },
  { studio: "スタジオ728", area: "関東・関西・名古屋・九州ほか", plan: "婚活ライトパック（ヘア＆ポイントメイク付）", price: "15,400円（税込）", hairmake: "込み（ベースメイクは済ませて来店）", data: "データ1カット", rental: "婚活用の衣装は確認できず（スーツの貸し出しはなし）", url: "https://studio728.jp/menu/marriage/" },
  { studio: "スタジオインディ", area: "関東・関西・名古屋", plan: "メイク・レタッチ付き 1ポーズ", price: "17,980円（税込）", hairmake: "込み（撮影のみは9,480円）", data: "データ1枚", rental: "なし", url: "https://konkatsu.studioindi.jp/" },
  { studio: "フォトスタジオセルフィット", area: "大阪・京都・名古屋・東京", plan: "女性用 婚活プラン 1ポーズ", price: "18,700円（税込）。土日祝は1,500円加算", hairmake: "込み（お直し。ベースメイクを含むフルメイクは4,400円加算）", data: "データ1カットまたはL判1枚", rental: "カーディガンやアクセサリー等を無料で貸し出し", url: "https://www.studioselfit.com/menu/miai/" },
  { studio: "銀座シルキア", area: "東京・銀座", plan: "2ポーズ撮影 お得パック（レディース）", price: "21,780円（税込）。土日祝は2,200円加算", hairmake: "込み（アップスタイルは2,200円加算）", data: "データ16カット", rental: "なし", url: "https://silkia.jp/service/marriage.html" },
  { studio: "メイクアップサロン アガール", area: "東京・外苑前", plan: "黄金比メイク&フォトプラン", price: "22,000円（税込・税抜の表記は確認できず）", hairmake: "込み", data: "データ10枚", rental: "あり。1着3,300円、ワンピース4,950円", url: "https://agirlbeauty.com/photo" },
  { studio: "タクミジュン", area: "東京・南青山、京都", plan: "婚活・お見合い写真（女性）", price: "南青山20,900円／京都17,600円（税込・税抜の表記は確認できず）", hairmake: "込み", data: "L判プリント4枚。データは別料金（全データ9,900円）", rental: "確認できず", url: "https://takumi-jun.com/matchmaking-photo" },
  { studio: "スタジオマリオ", area: "全国", plan: "スピードプレミアムプラン", price: "8,800円（税込）", hairmake: "なし（来店前に自分で準備）", data: "データ3枚とL版プリント3枚", rental: "大人の衣装は取り扱いなし", url: "https://www.studio-mario.jp/event/profile/" },
];

const TITLE = "婚活写真の女性の服装｜結婚相談所・写真スタジオ16件の公式記載を色・丈・柄で比較、女性プラン9社の料金";
const DESC = "婚活写真の女性の服装を、IBJ・ツヴァイ・サンマリエなど結婚相談所と写真スタジオ16件の公式ページで確認し、色・形・丈・柄・季節・アクセサリー・メイクを比較しました。年代別の違いと、女性プラン9社の料金・衣装レンタルの有無も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/knowledge/konkatsu-shashin-josei/" },
};

const faqs = [
  {
    q: "婚活写真で女性はワンピースでなければいけませんか？",
    a: `当サイトが${CHECKED}に確認した${TOTAL}件のうち${count("dress")}件がワンピースを挙げていますが、ワンピースを必須と明記したページはありませんでした。リングベルはスカートとトップスの組み合わせでも問題ないとし、ツヴァイとパートナーエージェントはパンツスタイルも選択肢に挙げています。naco-doは、男性のスーツに準ずる服装での撮影を依頼しています。入会する相談所の担当者にご確認ください。`,
  },
  {
    q: "黒や紺の服で婚活写真を撮ってもよいですか？",
    a: `確認した${TOTAL}件のうち${count("dark")}件が、黒や紺など暗い色を避ける、または注意するよう案内しています。リングベル・サンマリエ・naco-doが避けるよう案内しているのは、まっ黒の服、黒一色、全身黒です。ツヴァイは、黒や濃紺を選ぶ場合に明るい色のカーディガンを羽織る、顔周りに白やアイボリーを取り入れるといった方法を紹介しています。`,
  },
  {
    q: "婚活写真の服装は季節に合わせるべきですか？",
    a: `案内は分かれています。ツヴァイは季節を問わず使えるものを勧め、スタジオ728は季節感が出すぎる服を避けるよう案内しています。一方、naco-doは撮影時期の季節感を意識した服装を勧めています。サンマリエは、写真の服装と現在の季節感が大きくずれたときを撮り直しの目安の一つに挙げています。同じ写真を長く掲載する場合は、通年で着られる服が扱いやすいと考えられます。`,
  },
  {
    q: "40代・50代の女性は、どのような服装がよいとされていますか？",
    a: "ツヴァイは40代以上に、上質感のある素材や体のラインを自然に整えるシルエットを勧めています。スタジオインディは、40代にベージュのワンピース、50代にライトグレーなど明るい色でひざより長い丈のワンピースを挙げています。年代を数字で区切って服装を示していたのはこの2件で、いずれも目安としての案内です。",
  },
  {
    q: "女性の婚活写真の撮影料金はいくらですか？",
    a: "ヘアメイクとデータが料金に含まれる女性向けの最安プランは、7社で9,500円〜22,000円、中央値は17,980円でした（当サイトによる計算）。データの枚数、メイクの範囲、土日祝の加算が異なるため、予約前に各スタジオでご確認ください。",
  },
  {
    q: "婚活写真の衣装はレンタルできますか？",
    a: "料金を確認した写真スタジオ9社のうち、ワンピースの有料レンタルを確認できたのは、スターメーカースタジオ（心斎橋店のみ・1,500円）とアガール（4,950円）の2社です。スタジオインディ、NICEPIC!、銀座シルキアは衣装のレンタルを行っていません。オーネットは、衣装レンタルとヘアメイクを含む撮影を33,000円（税込）の有料オプションとして案内しています。",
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
  description: DESC,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/konkatsu-shashin-josei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活写真の女性の服装", item: "https://mu-su-bi-ba.com/knowledge/konkatsu-shashin-josei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const inner = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeKonkatsuShashinJosei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活写真の女性の服装" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活写真の女性の服装｜結婚相談所・写真スタジオ{TOTAL}件の公式記載を比較
        </h1>

        <div className="bg-[#FAF7F2] rounded-2xl p-6 mb-12 border border-[#E5DCCF]">
          <h2 className="text-base font-medium mb-4 text-[#2C2C2C]">
            公式ページで最も多く挙げられているのは明るい色のワンピースで、丈は膝丈からミモレ丈が目安です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所・連盟{AGENCIES}件と写真スタジオ{STUDIOS}件の公式ページを確認したところ、<strong>{TOTAL}件中{count("dress")}件がワンピース</strong>を挙げ、<strong>{count("bright")}件が明るい色・淡い色</strong>を勧めていました（当サイトによる集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>避けたい服装では、露出の多い服が<strong>{count("skin")}件</strong>、黒や紺など暗い色への注意が<strong>{count("dark")}件</strong>でした。丈を具体的に示した{count("length")}件は、膝丈から、ひざ下・ミモレ丈までの範囲です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ジャケットやスーツ、季節感の取り入れ方、40代の膝丈については、<strong>案内が分かれています</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>女性向け撮影プランは、ヘアメイクとデータを含む最安プランで<strong>9,500円〜22,000円</strong>（7社の中央値17,980円）です。ワンピースのレンタルを確認できたスタジオは9社中2社でした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>女性の服装について公式ページに書かれていること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>各社の公式ページのうち、婚活写真・お見合い写真の女性の服装に触れているものを{CHECKED}に確認し、同じ項目にそろえて要約しました。原文を確認できたページのみを掲載しています。「記載を確認できず」は、確認したページに記載が見当たらなかったことを示します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1500px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・スタジオ</th><th className={th}>形</th><th className={th}>色</th><th className={th}>丈・露出</th><th className={th}>柄</th><th className={th}>季節</th><th className={th}>アクセサリー</th><th className={th}>メイク</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {guideRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}<br /><span className="text-xs text-[#2C2C2C]/55">{r.kind}</span></td>
                      <td className={td}>{r.shape}</td><td className={td}>{r.color}</td><td className={td}>{r.length}</td><td className={td}>{r.pattern}</td><td className={td}>{r.season}</td><td className={td}>{r.accessory}</td><td className={td}>{r.makeup}</td>
                      <td className={td}>{r.docs.map((d) => (<span key={d.url} className="block"><a href={d.url} {...ext}>{d.label}</a></span>))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              表の内容の多くは、入会の条件となる規定ではなく、各社の記事や撮影案内に書かれた助言です。登録時の扱いに近い記載としては、naco-doのよくある質問に、婚活写真のマナーとして男性はスーツにジャケット、ネクタイ、女性は「それに準ずるファッション」での撮影を依頼する記載があります。リングベルのよくある質問には、フォーマルな服装で撮影した写真で登録し、女性はワンピースを選ぶ方が多いと記載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。ツヴァイの記事とnaco-doのよくある質問は、ブラウザで表示した内容を確認しました。IBJの記事は投稿日が2019年3月29日と表示されています。スタジオインディの40代の記載は<a href="https://konkatsu.studioindi.jp/blog/cloths_ladies40s/" {...ext}>40代女性向けの記事</a>もあわせて確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>{TOTAL}件の記載を項目ごとに数えた結果</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>記載の内容</th><th className={th}>合計（{TOTAL}件中）</th><th className={th}>相談所・連盟（{AGENCIES}件中）</th><th className={th}>写真スタジオ（{STUDIOS}件中）</th></tr></thead>
                <tbody>
                  {tallyRows.map((t) => (
                    <tr key={t.tag} className="border-t border-[#E5DCCF] align-top"><td className={td}>{t.label}</td><td className={td}>{count(t.tag)}件</td><td className={td}>{countKind(t.tag, "相談所・連盟")}件</td><td className={td}>{countKind(t.tag, "写真スタジオ")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>ワンピースの記載がなかったのはIBJの1件で、同社の記事は色とアクセサリーを中心に説明しています。記載がない項目は、その服装を認めていないという意味ではありません。また、リングベルはIBJに加盟し、セルフィットはIBJが「IBJグループスタジオ」と紹介しているスタジオです。関係のある会社を含むため、件数は互いに独立した意見の数ではなく、記載の傾向としてご覧ください。</p>
            <p className="text-xs text-[#2C2C2C]/55">件数は、上の表に掲載したページの記載を当サイトが分類して数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>案内が分かれている項目</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>ジャケット・スーツ</strong>：オーネットはジャケットとスカートのセットアップを基本スタイルに挙げ、スタジオマリオは体型に合ったスーツを婚活向けの例に掲載しています。アガールは、ビジネス感が強いとしてジャケットスタイルやスーツを避けた方がよいと案内しています。</li>
              <li><strong>季節感</strong>：ツヴァイは通年で着られる服を、naco-doは撮影時期の季節感を意識した服を勧めています。</li>
              <li><strong>膝丈</strong>：ツヴァイとスタジオ728は膝丈を挙げています。スタジオインディはひざ下・ミモレ丈を勧め、40代向けの記事では膝丈のスカートを適さない服装に含めています。</li>
              <li><strong>ノースリーブ</strong>：タクミジュンは薄手のノースリーブを選ぶ女性が多いと記載し、スタジオインディの40代向けの記事は避けるよう案内しています。</li>
              <li><strong>メイクの濃さ</strong>：ナチュラルメイクを勧めるページが{count("natural")}件ある一方、スタジオマリオとツヴァイは、写真では色が飛びやすいため普段より少しだけしっかりめのメイクを勧めています。</li>
            </ul>
            <p>判断に迷う場合は、複数の服を持参して撮影時に相談する方法があります。セルフィット、銀座シルキア、タクミジュンは、持参した服の中から選ぶ相談に応じると案内しています。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：前掲の各公式ページ、<a href="https://silkia.jp/qa.html" {...ext}>銀座シルキア よくある質問</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>年代による服装の違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>年代を数字で区切って女性の服装を示していたのは、ツヴァイとスタジオインディの{count("age")}件です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年代</th><th className={th}>ツヴァイ</th><th className={th}>スタジオインディ</th></tr></thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.age}</td><td className={td}>{r.zwei}</td><td className={td}>{r.indi}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>オーネットとパートナーエージェントは、年代を区切らずに、過剰な若作りを避けて年齢に合った服装を選ぶよう案内しています。ツヴァイも、年代別の例は基準であり、自分に合った好きな服を着るのが最もよいと説明しています。</p>
            <p>年代ごとの未婚率などの統計は、<Link href="/knowledge/20s/" className={inner}>20代女性の婚活</Link>、<Link href="/knowledge/40s/" className={inner}>40代の婚活の現状</Link>、<Link href="/knowledge/50s/" className={inner}>50代の婚活の現状</Link>のページで整理しています。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href="https://www.zwei.com/blog/kts019" {...ext}>ツヴァイ「婚活写真で男性ウケする服装とは？」</a>、<a href="https://www.zwei.com/times/kts876" {...ext}>同「結婚相談所で選ばれる女性の写真とは？」</a>、<a href="https://konkatsu.studioindi.jp/blog/clothes/" {...ext}>スタジオインディ 年代別の服装</a>、<a href="https://konkatsu.studioindi.jp/blog/cloths_ladies40s/" {...ext}>同 40代女性の服装</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>女性向け撮影プランの料金と衣装レンタル（写真スタジオ{priceRows.length}社）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式サイトに掲載されている婚活写真・お見合い写真の女性向けプランについて、ヘアメイクが料金に含まれるか、衣装を借りられるかを確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>スタジオ</th><th className={th}>地域</th><th className={th}>プラン</th><th className={th}>料金</th><th className={th}>ヘアメイク</th><th className={th}>受け取れるもの</th><th className={th}>衣装レンタル</th></tr></thead>
                <tbody>
                  {priceRows.map((r) => (
                    <tr key={r.studio} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={r.url} {...ext}>{r.studio}</a></td><td className={td}>{r.area}</td><td className={td}>{r.plan}</td><td className={td}>{r.price}</td><td className={td}>{r.hairmake}</td><td className={td}>{r.data}</td><td className={td}>{r.rental}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>ヘアメイクとデータの両方が料金に含まれる7社の最安プランは、9,500円、15,000円、15,400円、17,980円、18,700円、21,780円、22,000円で、中央値は17,980円でした（平日料金・当サイトによる計算）。データの枚数は1カットから35枚まで差があります。タクミジュンはデータが別料金のため、スタジオマリオはヘアメイクを行っていないため、この計算から除いています。</p>
            <p>メイクの範囲も異なります。スターメーカースタジオの9,500円のプラン、スタジオ728、セルフィットは、ベースメイクを済ませて来店し、目元や口元などを整える形式です。ファンデーションから任せたい場合は、フルメイクのプランや追加料金をご確認ください。</p>
            <p>相談所のサービスでは、オーネットが衣装レンタル、ヘアセット、ポイントメイクを含む「プロフィールフォト（ヘアメイク＋衣装）」を33,000円（税込）で案内しています。リングベルは、スターメーカースタジオの女性ヘアメイク付きの特別プランを14,000円と案内しています。男性向けの料金と、撮影時期・加工に関する相談所の決まりは<Link href="/knowledge/omiai-shashin-dansei/" className={inner}>お見合い写真（男性）の決まりと撮影料金</Link>のページに掲載しています。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href="https://www.starmaker.jp/costumerental" {...ext}>スターメーカースタジオ レンタル衣装</a>、<a href="https://studio728.jp/faq/" {...ext}>スタジオ728 よくある質問</a>、<a href="https://silkia.jp/qa.html" {...ext}>銀座シルキア よくある質問</a>、<a href="https://www.studio-mario.jp/service/qa/" {...ext}>スタジオマリオ よくある質問</a>、<a href="https://onet.co.jp/service/entry/option/" {...ext}>オーネット 自分磨きサービス</a>、<a href="https://ringbell-marriage.com/flow" {...ext}>リングベル 成婚までの流れ</a>（いずれも{CHECKED}確認）。アガールは、レンタル衣装を1着3,300円、ワンピースを4,950円と表示しています。料金は変更されることがあるため、予約前に各スタジオでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所を利用するときの確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>服を購入する前や撮影を予約する前に、次の点を相談所の担当者に確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>メイン写真の服装に決まりがあるか（ワンピース以外、パンツスタイル、黒や紺の可否）</li>
              <li>上半身と全身のどちらが必要か。全身の場合は丈と靴もあわせて準備する</li>
              <li>提携スタジオの割引があるか、ヘアメイクと衣装レンタルが含まれるか</li>
              <li>スタジオの背景色。ツヴァイは、白い背景に真っ白な服、暗い背景に黒い服では輪郭がわかりにくくなることがあると説明している</li>
              <li>服装の相談や、撮影した写真の選定に担当者が関わるか</li>
            </ul>
            <p>お見合い当日の服装は、写真とは別に案内されています。日本仲人連盟（NNR）の女性用の手引きは、スカート・ワンピース・柔らかい印象のパンツを挙げ、ビジネス用のパンツスーツ、全身黒の服装、Tシャツやデニムはふさわしくないとしたうえで、プロフィール写真に近い印象で会うよう求めています。</p>
            <p>写真の登録後の流れは<Link href="/knowledge/flow/" className={inner}>入会から成婚までの流れ</Link>、女性からの申し込みは<Link href="/knowledge/omiai-moshikomi/" className={inner}>お見合いは女性から申し込めるか</Link>、撮影費用を含む活動全体の費用は<Link href="/knowledge/cost/" className={inner}>結婚相談所の料金</Link>のページをご覧ください。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href="https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf" {...ext}>日本仲人連盟「お見合い・交際～ご成婚までの手引き」（女性用・PDF）</a>、<a href="https://www.zwei.com/blog/kts019" {...ext}>ツヴァイ 婚活写真の服装の記事</a>（いずれも{CHECKED}確認）。お見合い当日の服装の案内は、{TOTAL}件の集計に含めていません。</p>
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

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-shashin-dansei/" className={pill}>お見合い写真（男性）</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>女性からのお見合い申し込み</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/omiai-kekka/" className={pill}>お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

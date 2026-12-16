import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「婚活 香水」。お見合い・婚活パーティー・デートで香水をつけてよいか、つける場合の量・位置・時間。
// すべて 2026-12-17 に当サイトが直接取得して確認。
//
// ■ 公式案内13件（guideRows。件数は tags から自動計算。行を変えたら title・description・faqs・h1 の件数は手で直す）
// ・IBJ https://www.ibjapan.com/marriage/p_4882/ … ibj4882.html
// ・日本仲人連盟 女性用手引き https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf … nnr_f.pdf（男性用 guidance_male.pdf は香水の記載なし）
// ・オーネット https://onet.co.jp/marriage_column/2852/ … onet2852.html ／ 香水提案サービス https://onet.co.jp/announce/release/2026/20260701/ … onet0701.html
// ・ツヴァイ https://www.zwei.com/times/kts720 … zw720.html ／ https://www.zwei.com/blog/0091-2/ … zw0091.html
// ・サンマリエ https://www.sunmarie.co.jp/blog/konkatsu-blog-190616-1/ … sun0616.html
// ・パートナーエージェント 女性編 https://www.p-a.jp/contents/omiai/point/clothes_woman/ … pa_w.html（男性編 clothes_man は香水の記載なし … pa_m.html）
// ・ノッツェ https://www.nozze.com/blog/post-8906/ 、/post-8845/ … noz8906.html / noz8845.html
// ・ムスベル https://www.musbell.co.jp/blog/omiai-clothes/ 、/blog/konkatuparty/ … mus1.html / mus2.html
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/column/222 … pip222.html
// ・IBJ Matching https://www.partyparty.jp/user_contents/1/226 、/2/21 、/2/41 … pp226.html / pp21.html / pp41.html
// ・オトコン https://www.otocon.jp/column/appearance … oto_app.html
// ・ブライダルネット https://www.bridalnet.co.jp/marriage_columns/702/ … bn702.html
// ・EN-MUSUかがわ https://www.ems-kagawa.jp/pdf/main/midashinavi.pdf … 2026-12-17 はシステムメンテナンスで閲覧不可のため、
//   Internet Archive の 2026-09-06 保存分で確認（kagawa_wb.pdf）。
//   tags：avoid＝使用を控える・つけない・無臭のいずれかを案内／amount＝回数で量を示す／place＝つける位置を示す／softener＝柔軟剤の香りに触れる／soap＝石鹸の香りを挙げる
//   TMSイベントポータル（https://www.exeo-japan.co.jp/blog/cheat/partymanner/53/）は汗・口臭・体臭のみで香水の記載がないため、件数に含めない。
//
// ■ 調査
// ・オーネット 2024-07-10 https://onet.co.jp/wp-content/uploads/release_20240710.pdf … onet24.pdf（20～34歳独身1,464人、男性750・女性714、3つまで選択、7/3～7/6）
// ・オーネット 2026-05-13 https://onet.co.jp/announce/release/2026/20260513/ … onet0513.html（25～34歳独身270人、男性143・女性127、1つだけ選択、4/28～4/30）
// ・IBJ結婚みらい研究所 2026-08-31 https://www.ibjapan.jp/mirai-lab/survey-report/1103/ … lab1103.html（379名、男性270・女性109、複数回答）
//
// ■ 濃度・持続時間
// ・SHIRO https://shiro-shiro.jp/ec/sp?F=1619 、F=1190（2026年12月更新表示）… shiro1619.html / shiro1190.html
// ・資生堂 https://www.shiseido.co.jp/sw/beautyinfo/DB008068/ 、DB008123/ … shi8068.html / shi8123.html
//   「残る時刻の目安」＝12:30 につけたと仮定し、2社の目安の最短～最長を足した当サイトの計算。
//   パルファム5～7h→17:30～19:30、EDP 4～6h（SHIRO 5～6・資生堂 4～6）→16:30～18:30、EDT 1～4h（SHIRO 3～4・資生堂 1～3）→13:30～16:30、EDC 1～2h（SHIROのみ）→13:30～14:30。
//
// ■ 公的資料
// ・消費者庁 https://www.caa.go.jp/policies/policy/consumer_safety/other/index.html … caa_other.html、ポスターPDF … caa_poster.pdf（連名は7省庁。2026-05-14 にこども家庭庁・国土交通省が追加＝厚労省 令和8年5月29日事務連絡 mhlw_t.pdf）
// ・国民生活センター 2020-04-09 https://www.kokusen.go.jp/news/data/n-20200409_2.html 、https://www.kokusen.go.jp/pdf/n-20200409_2.pdf … kok2020.html / kok2020.pdf
//
// ■ 飲食店8店（TableCheck の各店予約ページ「お店からのお知らせ・ご質問」）… sushi.html / ichiau.html / tsubasa.html / tc_*.html
//   香水の案内がある店を検索で探したもので、無作為抽出ではない。refuse＝入店を断る場合があると明記。

const CHECKED = "2026年12月17日";
const IBJ_URL = "https://www.ibjapan.com/marriage/p_4882/";
const NNR_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const ONET_URL = "https://onet.co.jp/marriage_column/2852/";
const ONET_PERFUME_URL = "https://onet.co.jp/announce/release/2026/20260701/";
const ONET_2024_URL = "https://onet.co.jp/wp-content/uploads/release_20240710.pdf";
const ONET_2026_URL = "https://onet.co.jp/announce/release/2026/20260513/";
const ZWEI_URL = "https://www.zwei.com/times/kts720";
const ZWEI_WEAR_URL = "https://www.zwei.com/blog/0091-2/";
const SUN_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-190616-1/";
const PA_URL = "https://www.p-a.jp/contents/omiai/point/clothes_woman/";
const NOZZE_URL = "https://www.nozze.com/blog/post-8906/";
const NOZZE_WEAR_URL = "https://www.nozze.com/blog/post-8845/";
const MUSBELL_URL = "https://www.musbell.co.jp/blog/omiai-clothes/";
const MUSBELL_PARTY_URL = "https://www.musbell.co.jp/blog/konkatuparty/";
const PIP_URL = "https://pi-enmusubi.pipjapan.co.jp/column/222";
const PP_MALE_URL = "https://www.partyparty.jp/user_contents/1/226";
const PP_SCENT_URL = "https://www.partyparty.jp/user_contents/2/21";
const PP_ROOM_URL = "https://www.partyparty.jp/user_contents/2/41";
const OTO_URL = "https://www.otocon.jp/column/appearance";
const BN_URL = "https://www.bridalnet.co.jp/marriage_columns/702/";
const KAGAWA_URL = "https://www.ems-kagawa.jp/pdf/main/midashinavi.pdf";
const KAGAWA_ARCHIVE_URL = "https://web.archive.org/web/20260906021015/https://www.ems-kagawa.jp/pdf/main/midashinavi.pdf";
const LAB_URL = "https://www.ibjapan.jp/mirai-lab/survey-report/1103/";
const SHIRO_TYPE_URL = "https://shiro-shiro.jp/ec/sp?F=1619";
const SHIRO_EDC_URL = "https://shiro-shiro.jp/ec/sp?F=1190";
const SHISEIDO_URL = "https://www.shiseido.co.jp/sw/beautyinfo/DB008068/";
const SHISEIDO_PARTS_URL = "https://www.shiseido.co.jp/sw/beautyinfo/DB008123/";
const CAA_URL = "https://www.caa.go.jp/policies/policy/consumer_safety/other/index.html";
const MHLW_URL = "https://www.mhlw.go.jp/hourei/doc/tsuchi/T260601I0050.pdf";
const KOKUSEN_URL = "https://www.kokusen.go.jp/news/data/n-20200409_2.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Tag = "avoid" | "amount" | "place" | "softener" | "soap";
type GuideRow = { name: string; scene: string; stance: string; detail: string; tags: Tag[]; docs: { label: string; url: string }[] };

const guideRows: GuideRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    scene: "お見合い（男性向け）",
    stance: "ほどよい香りなら可",
    detail: "香水やコロンは匂いが強すぎると相手を不快にさせる場合があるため、「ほどよく香るくらいが理想」",
    tags: [],
    docs: [{ label: "男性の初めてのお見合い", url: IBJ_URL }],
  },
  {
    name: "日本仲人連盟（NNR）",
    scene: "お見合い（女性用の手引き）",
    stance: "つけすぎに注意",
    detail: "身だしなみの確認点に「香水のつけすぎによる強い香り」を挙げる",
    tags: [],
    docs: [{ label: "女性用手引き（PDF）", url: NNR_URL }],
  },
  {
    name: "オーネット",
    scene: "お見合い",
    stance: "つけすぎに注意",
    detail: "化粧や香水が濃すぎる女性は印象が悪くなることが多いと案内。一方、2026年7月から店舗で会員に香水を提案するサービスを順次開始",
    tags: [],
    docs: [{ label: "婚活の服装", url: ONET_URL }, { label: "香水提案サービス", url: ONET_PERFUME_URL }],
  },
  {
    name: "ツヴァイ",
    scene: "婚活全般（男性向け）・お見合い",
    stance: "無臭を勧める。使う場合は少量",
    detail: "香水や柔軟剤の強い香りは不快感の引き金になり得るとして無臭を勧める。使用する場合は「石鹸系の軽い香りを、腰のあたりにワンプッシュする程度」",
    tags: ["avoid", "amount", "place", "softener", "soap"],
    docs: [{ label: "清潔感の出し方", url: ZWEI_URL }, { label: "お見合いの服装", url: ZWEI_WEAR_URL }],
  },
  {
    name: "サンマリエ",
    scene: "お見合い（男女共通）",
    stance: "控えめなら可",
    detail: "男女共通の項目に「香水は控えめにする」",
    tags: [],
    docs: [{ label: "お見合いの流れ", url: SUN_URL }],
  },
  {
    name: "パートナーエージェント",
    scene: "お見合い（女性向け）",
    stance: "つけすぎに注意",
    detail: "基本的な身だしなみとして、髪型の乱れとともに「香水をつけすぎていないか」を確認",
    tags: [],
    docs: [{ label: "お見合いの服装 女性編", url: PA_URL }],
  },
  {
    name: "ノッツェ",
    scene: "お見合い",
    stance: "控えめ、または使用しない",
    detail: "「香水やコロンは控えめに（または使用しない）」。あわせて衣類の匂い（洗剤、柔軟剤）も確認",
    tags: ["avoid", "softener"],
    docs: [{ label: "お見合い前の準備", url: NOZZE_URL }, { label: "服装マナー", url: NOZZE_WEAR_URL }],
  },
  {
    name: "ムスベル",
    scene: "お見合い・婚活パーティー",
    stance: "控えめなら可",
    detail: "お見合いでは「アクセサリーや香水なども控えめに」、パーティーでは「香水の付けすぎも好みが分かれるため注意」。上品な香水は品格につながるとの記載もある",
    tags: [],
    docs: [{ label: "お見合いの服装", url: MUSBELL_URL }, { label: "婚活パーティーの選び方", url: MUSBELL_PARTY_URL }],
  },
  {
    name: "P!っと縁結び",
    scene: "お見合い",
    stance: "強い香りを避ける",
    detail: "避ける身だしなみとして「カジュアルすぎる服装や派手なアクセサリー、強すぎる香水など」を挙げる",
    tags: [],
    docs: [{ label: "お見合いまでの流れ", url: PIP_URL }],
  },
  {
    name: "IBJ Matching",
    scene: "婚活パーティー",
    stance: "男性向けは無臭を勧める。つける場合は適量",
    detail: "男性向けの記事は「無臭を目指してケア」。香りの記事は、つける場合は手首・足首に、身体から20cm程度離して吹きかけると案内。個室会場は香りがこもりやすい",
    tags: ["avoid", "place", "softener", "soap"],
    docs: [{ label: "男性の身だしなみ", url: PP_MALE_URL }, { label: "香り", url: PP_SCENT_URL }, { label: "個室の注意点", url: PP_ROOM_URL }],
  },
  {
    name: "オトコン",
    scene: "婚活パーティー",
    stance: "強くなければ可",
    detail: "香水をつけるのもよいが、強い香りを嫌だと感じる人もいる。石鹸の香りや「さり気なく香るような匂い」を勧める",
    tags: ["soap"],
    docs: [{ label: "身だしなみの基本", url: OTO_URL }],
  },
  {
    name: "ブライダルネット",
    scene: "デート（男性向け）",
    stance: "基本はつけない。使う場合は少量",
    detail: "「香水は基本つけない〜つけても1プッシュまで」",
    tags: ["avoid", "amount"],
    docs: [{ label: "身だしなみチェックシート", url: BN_URL }],
  },
  {
    name: "EN-MUSUかがわ（香川県の委託事業）",
    scene: "婚活全般",
    stance: "使用を控える",
    detail: "身だしなみのチェック項目に「香りの強いもの（香水・整髪料）の使用を控える」",
    tags: ["avoid"],
    docs: [{ label: "かがわの婚活 身だしNAVI", url: KAGAWA_URL }, { label: "2026年9月6日の保存分", url: KAGAWA_ARCHIVE_URL }],
  },
];

const TOTAL = guideRows.length;
const count = (t: Tag) => guideRows.filter((r) => r.tags.includes(t)).length;
const namesOf = (t: Tag) => guideRows.filter((r) => r.tags.includes(t)).map((r) => r.name.replace(/（.*）/, "")).join("、");

const countRows = [
  { item: "強い香り・つけすぎへの注意、または使用を控える案内", n: TOTAL, who: "13件すべて" },
  { item: "使用を控える・つけない・無臭のいずれかを案内", n: count("avoid"), who: namesOf("avoid") },
  { item: "石鹸の香りを、好まれやすい香り・軽い香りとして挙げる", n: count("soap"), who: namesOf("soap") },
  { item: "柔軟剤の香りに触れる", n: count("softener"), who: namesOf("softener") },
  { item: "つける量を回数で示す", n: count("amount"), who: `${namesOf("amount")}（いずれもワンプッシュ）` },
  { item: "つける位置を示す", n: count("place"), who: "ツヴァイ（腰のあたり）、IBJ Matching（手首・足首）" },
];

const surveyRows = [
  {
    name: "オーネット（2024年7月）",
    target: "20～34歳の独身男女1,464人",
    q: "異性の夏の身だしなみでNGだと思うもの（3つまで選択）",
    m: "31.6%（最多）",
    f: "31.9%（最多）",
    label: "香水の強い香り",
    url: ONET_2024_URL,
  },
  {
    name: "オーネット（2026年4月）",
    target: "25～34歳の独身男女270人",
    q: "異性の身だしなみでがっかりすること（1つだけ選択）",
    m: "18.2%（同率で最多）",
    f: "12.6%（4番目）",
    label: "香水の匂いが強すぎる",
    url: ONET_2026_URL,
  },
  {
    name: "IBJ結婚みらい研究所（2026年8月）",
    target: "ブライダルネット会員379名",
    q: "初デートで清潔感がないと感じるポイント（複数回答）",
    m: "61.1%",
    f: "87.2%",
    label: "口臭・体臭・香水の強さ（3つをまとめた選択肢）",
    url: LAB_URL,
  },
];

const typeRows = [
  { type: "パルファム", conc: "約15～30%", shiro: "約5～7時間", shiseido: "5～7時間", until: "17時30分～19時30分" },
  { type: "オードパルファム（EDP）", conc: "約8～15%", shiro: "約5～6時間", shiseido: "4～6時間", until: "16時30分～18時30分" },
  { type: "オードトワレ（EDT）", conc: "約5～8%", shiro: "約3～4時間", shiseido: "1～3時間", until: "13時30分～16時30分" },
  { type: "オーデコロン（EDC）", conc: "約3～5%", shiro: "約1～2時間", shiseido: "記載を確認できず", until: "13時30分～14時30分" },
];

const shopRows = [
  { name: "青山 鮨かねさか（THE AOYAMA GRAND HOTEL）", text: "「過度な香水や香りの強いものをつけてのご来店はお控えください」", refuse: false, url: "https://www.tablecheck.com/ja/shops/sushi-kanesaka-aoyamagrandhotel/reserve" },
  { name: "銀座 鮨よし", text: "「香りの強い香水等をお召になってのご来店はご遠慮ください」", refuse: false, url: "https://www.tablecheck.com/ja/sushiyoshiginza/reserve" },
  { name: "まんてん鮨 日本橋", text: "「香りの強い化粧品や香水のご使用をお控えいただいております」", refuse: false, url: "https://www.tablecheck.com/ja/shops/manten-sushi-nihonbashi/reserve" },
  { name: "鮨 逅", text: "「香水など強い香りのするものをつけてのご来店はご遠慮ください」", refuse: true, url: "https://www.tablecheck.com/ja/shops/ichi-au/reserve" },
  { name: "茶寮哲心", text: "「香水をつけてのご来店はご遠慮ください」（「過度な香水」と記載するコースもある）", refuse: true, url: "https://www.tablecheck.com/ja/shops/saryo-tessin/reserve" },
  { name: "鮨結う翼", text: "「香水の使用はご遠慮頂いております」", refuse: true, url: "https://www.tablecheck.com/ja/shops/sushi-yu-tsubasa/reserve" },
  { name: "鮨てんび 今池店", text: "「香水の使用はご遠慮頂いております」", refuse: true, url: "https://www.tablecheck.com/ja/shops/sushi-tembbi-imaike/reserve" },
  { name: "大阪天満宮 鮨とよなが", text: "「香水の使用はご遠慮頂いております」", refuse: true, url: "https://www.tablecheck.com/ja/shops/sushi-toyonaga/reserve" },
];
const refuseCount = shopRows.filter((r) => r.refuse).length;

const TITLE = "婚活で香水はつけてよい？結婚相談所・婚活パーティーなど公式13件の案内と、量・位置・持続時間の目安";
const DESCRIPTION =
  "婚活で香水をつけてよいかを、結婚相談所・婚活パーティー・県の支援事業の公式案内13件で確認しました。5件は控える・つけない・無臭を案内し、量を示す2件はワンプッシュです。つける位置、種類別の持続時間、香水を断る飲食店の例も整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/kousui/" },
};

const faqs = [
  {
    q: "お見合いに香水をつけて行ってもよいですか？",
    a: "当サイトが2026年12月17日に確認した、香水に触れている公式案内13件では、強い香りやつけすぎへの注意、または使用を控える案内がすべてにありました。このうち5件は、使用を控える・つけない・無臭のいずれかを案内しています。相手の好みがわからない初対面では、つけないことを基本とし、つける場合はワンプッシュまでに抑えることをおすすめしています。",
  },
  {
    q: "香水は何プッシュまでが目安ですか？",
    a: "回数を示していたのはツヴァイとブライダルネットの2件で、どちらもワンプッシュを上限の目安としています。SHIROは、オードトワレもオードパルファムも、まずは1～2プッシュが適量と案内しています。種類によって香りの強さが異なるため、製品の説明もあわせてご確認ください。",
  },
  {
    q: "香水はどこに、いつつければよいですか？",
    a: "ツヴァイは腰のあたり、IBJ Matchingは手首・足首を挙げています。資生堂は、食事の時はくるぶしや膝の裏につけること、出かける30分前くらいにつけて香りをなじませることを案内しています。汗をかきやすい場所は避けるよう、資生堂とIBJ Matchingの両方が案内しています。",
  },
  {
    q: "婚活パーティーでは、お見合いより香りに注意が必要ですか？",
    a: "会場の形式によって異なります。IBJ Matchingは、個室会場は異性との距離が近く香りがこもりやすいため、少しの香りでも相手に伝わると案内しています。個室型のパーティーに参加する場合は、香水を控えるか、ごく少量にすることをおすすめしています。",
  },
  {
    q: "香水をつけなければ、柔軟剤の香りは気にしなくてよいですか？",
    a: "柔軟剤の香りも確認の対象です。ツヴァイ、ノッツェ、IBJ Matchingの3件が、香水とあわせて柔軟剤の香りに触れています。国民生活センターには、柔軟仕上げ剤のにおいに関する相談が2014年4月から2020年1月までに928件寄せられました。当日の服は、香りの強い柔軟剤を避けて洗うことをおすすめしています。",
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
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kousui/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "香水と婚活", item: "https://mu-su-bi-ba.com/knowledge/kousui/" },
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

export default function KnowledgeKousui() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "香水と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活で香水はつけてよい？公式案内13件の比較と、お見合い・パーティー・デートでの量と位置の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（結婚相談所・婚活サービス・県の支援事業・メーカー・公的機関・飲食店の公式の記載を同日に確認。件数と時刻の計算は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />初対面では香水をつけないことを基本とし、つける場合はワンプッシュまでが目安です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>公式の案内</strong>：香水に触れている{TOTAL}件のすべてが、強い香りやつけすぎへの注意、または使用を控えることを案内しています。<strong>{count("avoid")}件</strong>は、控える・つけない・無臭のいずれかを案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>量と位置</strong>：回数を示す{count("amount")}件は、いずれも<strong>ワンプッシュ</strong>です。位置は腰のあたりや手首・足首、食事の時はくるぶしや膝の裏が挙げられています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相手の受け止め方</strong>：20～34歳の独身男女への調査では、異性の「香水の強い香り」をNGとした人が<strong>男性31.6%・女性31.9%</strong>で、ともに最多でした（夏の身だしなみについての質問）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>食事の予定がある場合</strong>：鮨店・日本料理店などには、香水をつけた来店を断る場合があると明記する店があります。予約ページの注意事項をご確認ください。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>香水について公式に書かれていること（{TOTAL}件の比較）</h2>
          <div className={bodyCls}>
            <p>
              結婚相談所・連盟、婚活パーティー、婚活サイト、県の結婚支援事業の公式ページから、香水に触れている記載を確認しました。扱いは、記載の内容をもとに当サイトが整理したものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>運営・サービス</th>
                    <th className={th}>対象の場面</th>
                    <th className={th}>香水の扱い</th>
                    <th className={th}>公式の記載</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {guideRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={cell}>{r.scene}</td>
                      <td className={cell}>{r.stance}</td>
                      <td className={cell}>{r.detail}</td>
                      <td className={cell}>
                        {r.docs.map((d, i) => (
                          <span key={d.url}>{i > 0 && "、"}<a href={d.url} {...ext}>{d.label}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>{TOTAL}件の記載を項目ごとに数えた結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>記載の内容</th>
                    <th className={th}>件数</th>
                    <th className={th}>該当する運営・サービス</th>
                  </tr>
                </thead>
                <tbody>
                  {countRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{r.n}件</td>
                      <td className={cell}>{r.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              いずれも身だしなみの案内であり、違反した場合の扱いを定めた規約ではありません。違いが表れているのは、香りを「控えめにつける」か「つけずに無臭に整える」かという点です。男性向けの案内では、ツヴァイ・IBJ Matching・ブライダルネットの3件が、つけないことや無臭を基本としています。
            </p>
            <p>
              一方、<Link href="/review/onet/" className={linkCls}>オーネット</Link>は2026年7月から、店舗に香水のサンプルを置き、アドバイザーが会員に合う香りを提案するサービスを順次開始しています。香りを取り入れたい方は、所属する相談所の担当者に、強さを確かめてもらう方法もあります。
            </p>
            <p className={src}>
              出典：表内の各公式ページ（{CHECKED}確認）。EN-MUSUかがわの公式サイトは同日時点でシステムメンテナンスのため閲覧できず、Internet Archiveに保存された2026年9月6日時点の資料で確認しました。IBJ MatchingとブライダルネットはIBJが、オトコンとパートナーエージェントはタメニーが運営しており、{TOTAL}件には同じ会社のサービスを含みます。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>異性の香水の強い香りを気にする人の割合</h2>
          <div className={bodyCls}>
            <p>婚活サービスの運営会社が公表している調査から、香水に関する結果を抜き出しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>調査</th>
                    <th className={th}>対象</th>
                    <th className={th}>質問</th>
                    <th className={th}>選択肢</th>
                    <th className={th}>男性の回答</th>
                    <th className={th}>女性の回答</th>
                  </tr>
                </thead>
                <tbody>
                  {surveyRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><a href={r.url} {...ext}>{r.name}</a></td>
                      <td className={cell}>{r.target}</td>
                      <td className={cell}>{r.q}</td>
                      <td className={cell}>{r.label}</td>
                      <td className={cell}>{r.m}</td>
                      <td className={cell}>{r.f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              質問の形式と選択肢が異なるため、3つの調査の割合をそのまま比べることはできません。2024年の調査では、女性のうち20～24歳の29.7%に対し、30～34歳では39.4%が「香水の強い香り」を選んでおり、年代による差もみられます。
            </p>
            <p>
              香水だけをたずねた2つの調査で問われているのは「強い」香りです。ほのかに香る程度の香水をどう感じるかは、これらの調査からはわかりません。
            </p>
            <p className={src}>
              出典：結婚相手紹介サービス「オーネット」調査（<a href={ONET_2024_URL} {...ext}>2024年7月10日公表</a>）、結婚相談所「オーネット」調査（<a href={ONET_2026_URL} {...ext}>2026年5月13日公表</a>）、<a href={LAB_URL} {...ext}>IBJ結婚みらい研究所「夏の服装と婚活調査」</a>（2026年8月31日公表）（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>香水の種類ごとの持続時間と、お見合いの後まで残る時刻の目安</h2>
          <div className={bodyCls}>
            <p>
              香水は香料の濃度によって呼び方と持続時間が変わります。SHIROと資生堂が公式サイトで示す目安をもとに、13時のお見合いの30分前（12時30分）につけた場合に、香りが残る時刻を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>種類</th>
                    <th className={th}>香料の濃度（SHIRO）</th>
                    <th className={th}>持続時間（SHIRO）</th>
                    <th className={th}>持続時間（資生堂）</th>
                    <th className={th}>12時30分につけた場合に香りが消える時刻の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {typeRows.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.type}</td>
                      <td className={td}>{r.conc}</td>
                      <td className={td}>{r.shiro}</td>
                      <td className={td}>{r.shiseido}</td>
                      <td className={td}>{r.until}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              オードパルファムは、昼につけても夕方まで残る計算です。その日のうちに食事の予定がある場合は、持続時間の短いオーデコロンやオードトワレを選ぶか、つけずに出かける方法が考えられます。
            </p>
            <p>
              濃度と持続時間は法律で定められたものではなく、メーカーや製品によって異なるとSHIROは説明しています。オードトワレでは2社の目安に1～3時間と3～4時間という開きがあるため、初めての香水は、予定のない日に何時間残るかを確かめておくことをおすすめしています。
            </p>
            <p className={src}>
              出典：<a href={SHIRO_TYPE_URL} {...ext}>SHIRO「オードパルファムとオードトワレの違いとは？」</a>、<a href={SHISEIDO_URL} {...ext}>資生堂「男性のための美容辞典 フレグランス 徹底解説」</a>（2018年5月14日公開）（{CHECKED}確認）。時刻は、2社の目安のうち最も短い時間と最も長い時間を12時30分に加えた当サイトの計算です（オーデコロンはSHIROの目安のみ）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>つける場合の量・位置・タイミング</h2>
          <div className={bodyCls}>
            <p>公式の案内に書かれている内容を、項目ごとに整理すると次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>量</strong>：ツヴァイとブライダルネットはワンプッシュを目安としています。SHIROは、オードトワレもオードパルファムもまずは1～2プッシュが適量、オーデコロンは2～4プッシュが目安と案内しています。婚活では、婚活サービス側の少ない目安に合わせることをおすすめしています。</li>
              <li><strong>位置</strong>：香りが立ちやすいのは、手首や耳の後ろなど体温の高い場所です。強く香らせないためには、腰のあたり（ツヴァイ）や、腰・ひざの裏・足首などの下半身（SHIRO）が挙げられています。</li>
              <li><strong>食事の時</strong>：資生堂は、料理の香りを感じられるよう、くるぶしや膝の裏につけることを案内しています。お酒や食事の匂いがわからなくなるような強い香りは「禁物」としています。</li>
              <li><strong>タイミング</strong>：資生堂は出かける30分前くらい、SHIROはオードトワレについて10分～30分ほど前を挙げています。会う直前のつけ直しは避けると、つけた直後の香りを抑えられます。</li>
              <li><strong>避ける場所</strong>：IBJ Matchingと資生堂は、汗をかきやすい部位を避けるよう案内しています。IBJ Matchingは、つける前に身体や服が清潔かを確認することも挙げています。</li>
              <li><strong>強さの確認</strong>：資生堂は、自分でほのかに香ると感じるくらいを目安としています。IBJ Matchingは、心配な場合は友人などに相談しながら量を調整することを勧めています。</li>
            </ul>
            <p className={src}>
              出典：<a href={ZWEI_URL} {...ext}>ツヴァイ</a>、<a href={BN_URL} {...ext}>ブライダルネット</a>、IBJ Matching（<a href={PP_SCENT_URL} {...ext}>香り</a>・<a href={PP_ROOM_URL} {...ext}>個室の注意点</a>）、SHIRO（<a href={SHIRO_TYPE_URL} {...ext}>種類の違い</a>・<a href={SHIRO_EDC_URL} {...ext}>オーデコロンの使い方</a>）、資生堂（<a href={SHISEIDO_URL} {...ext}>フレグランス 徹底解説</a>・<a href={SHISEIDO_PARTS_URL} {...ext}>香水のつけ方</a>）（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>お見合い・婚活パーティー・デートでの判断の目安</h2>
          <div className={bodyCls}>
            <p>上の案内をもとに、当サイトが場面ごとに整理した目安は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>お見合い</strong>：相手の香りの好みを事前に確かめる機会が少ないため、つけないことを基本とします。汗・口臭・衣類の匂いの手入れを優先し、つける場合は下半身にワンプッシュまでとします。</li>
              <li><strong>個室型の婚活パーティー</strong>：IBJ Matchingは、個室では香りがこもりやすく、少しの香りでも相手に伝わると案内しています。香水は控えるか、ごく少量にとどめます。</li>
              <li><strong>食事のデート</strong>：料理の香りを妨げないことを優先します。鮨店や日本料理店のカウンター席では、つけずに出かけることをおすすめしています。</li>
              <li><strong>交際が進んだ後</strong>：相手に香りの好みや苦手な香りをたずねたうえで、種類と量を決められます。体調への影響がある方もいるため、つけてよいかを確認すると安心です。</li>
            </ul>
            <p>
              服装を含めた準備は、女性は<Link href="/knowledge/konkatsu-shashin-josei/" className={linkCls}>婚活写真の服装（女性）</Link>、男性は<Link href="/knowledge/omiai-shashin-dansei/" className={linkCls}>お見合い写真（男性）の決まり</Link>でご説明しています。当日に持参する品物は<Link href="/knowledge/omiai-temiyage/" className={linkCls}>お見合いの手土産</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>香水をつけた来店を控えるよう求めている飲食店の例</h2>
          <div className={bodyCls}>
            <p>
              予約サイト「TableCheck」の各店の予約ページで、香水に関する注意事項を確認しました。{shopRows.length}店のうち{refuseCount}店は、入店を断る場合があることも明記しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>店名</th>
                    <th className={th}>予約ページの記載</th>
                    <th className={th}>入店を断る場合の明記</th>
                  </tr>
                </thead>
                <tbody>
                  {shopRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><a href={r.url} {...ext}>{r.name}</a></td>
                      <td className={cell}>{r.text}</td>
                      <td className={td}>{r.refuse ? "あり" : "記載を確認できず"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              香水の案内がある店を探して確認したもので、飲食店全体に占める割合を示すものではありません。初対面の相手と食事をする場合は、店の注意事項を確認し、相手にもあらかじめ伝えておくと、当日の入店の支障を避けられます。
            </p>
            <p className={src}>出典：表内の各店の予約ページ（{CHECKED}確認）。記載は変更されることがあります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>香りで困っている方への配慮について公的機関が案内していること</h2>
          <div className={bodyCls}>
            <p>
              消費者庁は、こども家庭庁・文部科学省・厚生労働省・経済産業省・国土交通省・環境省と連名で、啓発ポスター「その香り 困っている人もいます」を公表しています。香りの感じ方には個人差があり、自分にとって快適な香りでも困っている人がいることへの理解と、香り付き製品を使うときの周囲への配慮を呼びかける内容です。2026年5月に、こども家庭庁と国土交通省が加わりました。
            </p>
            <p>
              国民生活センターの2020年の公表資料によると、柔軟仕上げ剤のにおいに関する相談は、2014年4月から2020年1月までに928件寄せられ、このうち594件（64%）が危害があったという申し出でした。年間では130～250件程度です。柔軟仕上げ剤に関する相談の件数であり、香水に関する件数ではありません。また、相談者の申し出にもとづく情報であり、事実関係が必ずしも確認されたものではないと注記されています。
            </p>
            <p>
              婚活の相手が香りで体調に影響を受けるかどうかは、プロフィールだけではわからないことがあります。初めて会う日は、香水だけでなく、柔軟剤や整髪料の香りも控えめにすることをおすすめしています。反対に、ご自身が香りを苦手とする場合は、担当者を通じて事前に相手へ伝えられるかを相談所にご確認ください。
            </p>
            <p className={src}>
              出典：<a href={CAA_URL} {...ext}>消費者庁「その香り困っている人もいます」</a>、<a href={MHLW_URL} {...ext}>厚生労働省 令和8年5月29日事務連絡（PDF）</a>、<a href={KOKUSEN_URL} {...ext}>国民生活センター「柔軟仕上げ剤のにおいに関する情報提供（2020年）」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>香水の有無によって、お見合いの成立や交際への進展がどう変わるかを比べた調査</li>
              <li>ほのかに香る程度の香水を、初対面の相手がどう感じるかを示した調査</li>
              <li>香水に限った消費生活相談の件数と、柔軟仕上げ剤のにおいに関する2020年2月以降の全国の相談件数</li>
              <li>日本仲人連盟の男性用手引き、パートナーエージェントの男性編、TMSイベントポータルの男性向けマナーページでの香水の扱い（香水の記載を確認できなかったため、{TOTAL}件には該当する記載のみを含めています）</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/omiai-temiyage/" className={pill}>お見合いの手土産</Link>
            <Link href="/knowledge/omiai-warikan/" className={pill}>お見合いのお茶代</Link>
            <Link href="/knowledge/konkatsu-shashin-josei/" className={pill}>婚活写真の服装（女性）</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className={pill}>お見合い写真（男性）</Link>
            <Link href="/knowledge/youshi-dansei/" className={pill}>男性の容姿と婚活</Link>
            <Link href="/review/ibj-matching/" className={pill}>IBJ Matching</Link>
            <Link href="/review/onet/" className={pill}>オーネット</Link>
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

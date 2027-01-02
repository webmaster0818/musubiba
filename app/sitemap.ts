import type { MetadataRoute } from "next";
import { DB_PREFS, loadAgencyDb, indexableAgencies } from "@/lib/agencies";
import AGENCY_IBJ_20261117 from "@/data/lastmod-agency-2026-11-17.json";

export const dynamic = "force-static";

const BASE = "https://mu-su-bi-ba.com";
const LASTMOD = "2026-08-23";
// 個別に更新したページの lastmod（2026-10-14: 提携16社のレビューを公式再確認・口コミの出典追記）
const UPDATED: Record<string, string> = Object.fromEntries(
  [
    "/review/fiore", "/review/smartread", "/review/seven", "/review/mars-cafe", "/review/naco-do",
    "/review/en-konkatsu", "/review/sunmarie", "/review/partner-agent", "/review/ibj-members",
    "/review/bridal-tulip", "/review/hero-marriage", "/review/wellsma", "/review/excellence-aoyama",
    "/review/folli-partner", "/review/pitto", "/review/bellroad",
    "", "/compare", "/compare/cheap", "/compare/30s", "/compare/sunmarie-vs-musbell", "/review/ringbell", "/review/musbell", "/knowledge/renmei", "/knowledge/seikon-ritsu",
  ].map((r) => [r, "2026-10-14"]),
);
// 2026-10-17: セブン（公式で確認できない記載のFAQ追加）・流山おおたかの森（title/冒頭の改善）
for (const r of ["/review/seven", "/review/nagareyama-otakanomori"]) UPDATED[r] = "2026-10-17";
// 2026-10-18: 解約・返金のルール（流山おおたかの森の解約・休会条件を公式で確認し更新）
UPDATED["/knowledge/kaiyaku"] = "2026-10-18";
// 2026-10-19: フィオーレ（料金ページを公式で再確認・確認日を更新）
UPDATED["/review/fiore"] = "2026-10-19";
// 2026-10-19: 費用ガイド（「月会費が一番安い」FAQを24社の料金データと一致させた）
UPDATED["/knowledge/cost"] = "2026-10-19";
// 2026-10-19: オンライン比較（/compare/cheap/ へのリンク文言の掲載社数を24社に修正）
UPDATED["/compare/online"] = "2026-10-19";
// 2026-10-21: 安い相談所の比較（確認日の表記を社ごとの実データに統一）・解約・返金のルール（未確認12社を公式で再確認）
UPDATED["/compare/cheap"] = "2026-10-21";
UPDATED["/knowledge/kaiyaku"] = "2026-10-21";
// 2026-10-21: フィオーレ（公式料金表の改定＝スマートコース・お見合い回数保証・活動制限1,100円を反映、解約・返金条件を追記）・料金比較一覧
for (const r of ["/review/fiore", "/compare", ""]) UPDATED[r] = "2026-10-21";
// 2026-10-21: 4社の公式再確認（チューリップ交際成立時の手数料・エクセレンス青山の男女別料金・ウェルスマIBJ会員数・フォリ成婚率期間/受賞）
for (const r of ["/review/bridal-tulip", "/review/excellence-aoyama", "/review/wellsma", "/review/folli-partner", "/mens", "/compare/online", "/knowledge/renmei", "/knowledge/seikon-ritsu", "/compare/folli-vs-musbell"]) UPDATED[r] = "2026-10-21";
// 2026-10-22: レビューの確認日表記を最終更新・公式で確認した日にそろえた（Code For Marriageは公式で再確認）
UPDATED["/review/code-for-marriage"] = "2026-10-28";
// 2026-10-22: マーズカフェ（2団体加盟オプション＋2,200円・休会費を公式で確認、エキテン口コミ13件の集計）
UPDATED["/review/mars-cafe"] = "2026-10-28";
// 2026-10-22: セブン（媒体別の口コミ傾向・悪い口コミの分類を追加）
UPDATED["/review/seven"] = "2026-10-22";
// 2026-10-23: ムスベル・ツヴァイ・オーネット・nikoブライダルの料金を公式で再確認（3社は料金改定後の値に更新）。関連する比較・知識ページも更新
UPDATED["/review/musbell"] = "2026-10-23";
UPDATED["/review/zwei"] = "2026-10-23";
UPDATED["/review/onet"] = "2026-10-28";
UPDATED["/review/niko-bridal"] = "2026-10-23";
UPDATED["/compare"] = "2026-10-23";
UPDATED["/compare/cheap"] = "2026-10-23";
UPDATED["/knowledge/cost"] = "2026-10-23";
UPDATED["/knowledge/renmei"] = "2026-10-23";
UPDATED["/knowledge/seikon-ritsu"] = "2026-10-23";
UPDATED["/compare/folli-vs-musbell"] = "2026-10-23";
UPDATED["/compare/musbell-vs-ringbell"] = "2026-10-23";
UPDATED["/compare/tulip-vs-musbell"] = "2026-10-23";
UPDATED["/compare/sunmarie-vs-musbell"] = "2026-10-23";
UPDATED["/compare/ibj-vs-musbell"] = "2026-10-23";
UPDATED["/concierge"] = "2026-10-23";
UPDATED[""] = "2026-10-23";
// 2026-10-23 12:00成長: スマリッジ・ヒーローマリッジ・P!っと縁結び（競合比較で不足していた口コミのテーマ別集計・悪い口コミFAQ等を追加）・成婚率（スマリッジ69%）
for (const r of ["/review/smartread", "/review/hero-marriage", "/review/pitto", "/knowledge/seikon-ritsu"]) UPDATED[r] = "2026-10-23";
// 2026-10-24 12:00成長: IBJメンバーズ・パートナーエージェント（オリコン利用者コメントのテーマ別集計・とは要約・公式再確認）・ベルロード（口コミの掲載状況と公式掲載の成婚者の声6件の集計）
for (const r of ["/review/ibj-members", "/review/partner-agent", "/review/bellroad"]) UPDATED[r] = "2026-10-24";
// 2026-10-25 12:00成長: ウェルスマ・エクセレンス青山・ブライダルチューリップ・フォリパートナー（IBJ口コミ全件のテーマ別集計・低評価の内容・媒体別件数・公式再確認）
for (const r of ["/review/wellsma", "/review/excellence-aoyama", "/review/bridal-tulip", "/review/folli-partner"]) UPDATED[r] = "2026-10-25";
// 2026-10-27 12:00成長: エン婚活エージェント（全額返金保証規約〈2026/7/1改定〉の適用条件・対象外7条件、口コミの論点と公式の定めの照合、とは要約、FAQ2問、公式再確認）
UPDATED["/review/en-konkatsu"] = "2026-10-27";
// 2026-10-27 16:00挽回: 流山おおたかの森（成婚率68.4%公表を反映・成婚者の声37件の集計・解約規定）、nikoブライダル（成婚実績40件の集計・AWARD 6年連続・会員数更新）、
// マリッジプロ（正式名称・根拠のない口コミ傾向を公式の声4件に置換・強みを公式記載に）、セブン（料金再確認・入会資格FAQ）、成婚率・連盟ページの該当社
for (const r of ["/review/nagareyama-otakanomori", "/review/niko-bridal", "/review/marriage-pro", "/review/seven", "/knowledge/seikon-ritsu", "/knowledge/renmei"]) UPDATED[r] = "2026-10-27";
// 2026-11-11 12:00成長: フィオーレ（オリコン利用者の声18件の集計・割引3種・会員数の内訳・年代別成婚率）、ヒーローマリッジ（プラン別内容・解約条件・支援人数を公式で更新）、
// チューリップ（入会金の内訳・返金対象外の費用）、エクセレンス青山（11月のキャンペーン）、ベルロード（FAQ3問）、ウェルスマ（IBJ口コミ件数）
for (const r of ["/review/fiore", "/review/hero-marriage", "/review/bridal-tulip", "/review/excellence-aoyama", "/review/bellroad", "/review/wellsma"]) UPDATED[r] = "2026-11-11";
// 2026-11-14 前倒し再対策（施主判断）: セブン（運営会社・サロン所在地とアクセス・無料説明会・2名担当体制の訂正・成婚実績・口コミ方針・LINE特典を公式で確認して追記）
UPDATED["/review/seven"] = "2026-11-14";
// 2026-11-14 12:00成長: マーズカフェ（入会金改定88,000円・IBJ口コミ44件の集計・口コミの要点・2026年10月の成婚退会者数）と、料金・成婚率を参照するページ
for (const r of ["/review/mars-cafe", "/compare", "/compare/cheap", "/concierge", "/knowledge/cost", "/knowledge/seikon-ritsu", "/knowledge"]) UPDATED[r] = "2026-11-14";
// 2026-11-15 12:00成長: 変更済みなのに lastmod が古かった受け皿を実際の修正日に（smartread 11/3・サンマリエ 10/31・エン婚活 11/14〈マーズカフェへのリンク〉・naco-do/compare/online 11/15 朝の公式再照合）
UPDATED["/review/smartread"] = "2026-11-03";
UPDATED["/review/sunmarie"] = "2026-10-31";
UPDATED["/review/en-konkatsu"] = "2026-11-14";
for (const r of ["/review/naco-do", "/compare/online"]) UPDATED[r] = "2026-11-15";
// 2026-11-15 12:00成長(2): changes.jsonl に記録した修正日より lastmod が古かったページ（トップ・FAQ・連盟・4社レビュー・相談所ページ13件）
UPDATED[""] = "2026-11-01";
UPDATED["/knowledge/renmei"] = "2026-10-28";
UPDATED["/review/marriage-pro"] = "2026-10-31";
UPDATED["/review/ringbell"] = "2026-10-31";
UPDATED["/faq"] = "2026-11-01";
UPDATED["/review/musbell"] = "2026-10-31";
// 2026-11-15: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/tekireiki", "/knowledge/50s", "/knowledge/senior", "/knowledge/saikon", "/knowledge/shibetsu-saikon", "/knowledge"]) UPDATED[r] = "2026-11-15";
// 2026-11-16: ウェルスマの会員数をページ間で統一（公式トップ IBJ 111,572名・2026年10月末時点、data/wellsma.ts から参照）、kaiyaku のエン婚活行を公式で再確認
for (const r of ["/review/wellsma", "/knowledge/renmei", "/compare/online", "/review/bellroad", "/review/excellence-aoyama", "/knowledge/kaiyaku"]) UPDATED[r] = "2026-11-16";
// 2026-11-16(2): ウェルスマの料金変更（マイペースプラン 初期19,800円・月9,800円・成婚料109,800円、公式 plan-2 で確認）を data/fees.ts・PLAN_FEES と各ページに反映。/mens/ の IBJ 会員数を IBJ 公式の111,572名（2026年10月末時点）に更新
for (const r of ["/compare", "/compare/cheap", "/mens", "/knowledge/cost", "", "/review/pitto", "/review/ringbell", "/review/smartread", "/review/musbell"]) UPDATED[r] = "2026-11-16";
// 2026-11-16(3): 競合参考ページ拡張（kwexp）で knowledge に3本追加
for (const r of ["/knowledge/single-father", "/knowledge/deaiba", "/knowledge/hyogo-deai", "/knowledge", "/knowledge/saikon", "/knowledge/shibetsu-saikon"]) UPDATED[r] = "2026-11-16";
// 2026-11-17: エン婚活エージェントの比較表の料金（旧値 登録料10,780円・月会費14,300円 → 公式 33,000円・16,500円、data/fees.ts 参照に変更）、
// IBJ会員数（110,420名・2026年7月時点 → IBJ公式 111,572名・2026年10月末時点、data/ibj.ts 参照に変更）
for (const r of ["/review/wellsma", "/review/pitto", "/review/mars-cafe", "/knowledge/renmei", "/compare/ibj-vs-musbell"]) UPDATED[r] = "2026-11-17";
// 2026-11-17: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/single-mother", "/knowledge/mie", "/knowledge/ishikawa", "/knowledge/akita", "/knowledge"]) UPDATED[r] = "2026-11-17";
UPDATED["/knowledge/jieikan"] = "2027-01-01";
// 2026-11-18: kaiyaku のスマリッジ行・休会FAQを公式利用規約（2026年10月13日改定版）で再照合し確認日を更新（内容は一致）
UPDATED["/knowledge/kaiyaku"] = "2026-11-18";
// 2026-11-18: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/okinawa", "/knowledge/oita", "/knowledge/okayama", "/knowledge/nagano", "/knowledge/niigata", "/knowledge"]) UPDATED[r] = "2026-11-18";
// 2026-11-19: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kagoshima", "/knowledge/fukuchiyama", "/knowledge/takamatsu", "/knowledge/nagasaki", "/knowledge/saga", "/knowledge"]) UPDATED[r] = "2026-11-19";
// 2026-11-20: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kumamoto", "/knowledge/gifu", "/knowledge/yamanashi", "/knowledge/obihiro", "/knowledge/matsumoto", "/knowledge"]) UPDATED[r] = "2026-11-20";
// 2026-11-19: kaiyaku の10月確認3社（マリッジプロ・リングベル・流山）と7〜8月確認4社（フォリ・ヒーロー・ベルロード・Code For Marriage）を公式で再照合。フォリのレビューはクーリングオフの起算を公式表記に修正
for (const r of ["/knowledge/kaiyaku", "/review/folli-partner"]) UPDATED[r] = "2026-11-19";
// 2026-11-20: マリッジプロの乗換えプラン2種・パパママキッズ婚活を公式 price で確認し PLAN_FEES に追加。renmei の月会費レンジ（0円〜）に対象条件を明記
UPDATED["/knowledge/renmei"] = "2026-11-20";
// 2026-11-21: スマリッジ（停止中・施主判断待ち）・マーズカフェ・ウェルスマを除く21社の料金を公式料金ページで照合（全社一致・金額変更なし）。各レビューの料金確認日と
// FEE_CHECKED 由来の確認日（/compare/cheap/・2社比較）を 2026-11-21 に更新。/compare/ はフォリパートナーの初期費用の表記を公式の項目名に修正
for (const r of ["/review/naco-do", "/review/seven", "/review/bridal-tulip", "/review/excellence-aoyama", "/review/bellroad", "/review/nagareyama-otakanomori", "/review/code-for-marriage", "/review/pitto", "/review/niko-bridal", "/review/en-konkatsu", "/review/hero-marriage", "/review/musbell", "/review/zwei", "/review/onet", "/review/sunmarie", "/review/folli-partner", "/review/ibj-members", "/review/partner-agent", "/review/fiore", "/review/marriage-pro", "/review/ringbell", "/compare", "/compare/cheap", "/compare/musbell-vs-ringbell", "/compare/tulip-vs-musbell"]) UPDATED[r] = "2026-11-21";
// 2026-11-21: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/tochigi", "/knowledge/gunma", "/knowledge/miyazaki", "/knowledge/yamagata", "/knowledge/iwaki", "/knowledge"]) UPDATED[r] = "2026-11-21";
// 2026-11-22: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/fukui", "/knowledge/shiga", "/knowledge/tokushima", "/knowledge/toyama", "/knowledge/kochi", "/knowledge"]) UPDATED[r] = "2026-11-22";
// 2026-11-23: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/ueda", "/knowledge/toyooka", "/knowledge/hachinohe", "/knowledge/miai-renai", "/knowledge/asahi", "/knowledge"]) UPDATED[r] = "2026-11-23";
// 2026-11-24: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/miki", "/knowledge/40s", "/knowledge/kakogawa", "/knowledge/takasaki", "/knowledge/tsukuba", "/knowledge"]) UPDATED[r] = "2026-11-24";
// 2026-11-25: 乗り換えガイド新設（結婚相談所見直しの窓口・施主 mi26rock 11/24 依頼）
for (const r of ["/knowledge/norikae", "/knowledge"]) UPDATED[r] = "2026-11-25";
// 2026-11-25: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/tottori", "/knowledge/yamaguchi", "/knowledge/ota", "/knowledge/chikugo", "/knowledge/nakatsu"]) UPDATED[r] = "2026-11-25";
// 2026-11-26: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kitakyushu", "/knowledge/kurashiki", "/knowledge/tome", "/knowledge/setagaya", "/knowledge/shiojiri", "/knowledge"]) UPDATED[r] = "2026-11-26";
// 2026-11-27: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/wakayama", "/knowledge/ichinomiya", "/knowledge/maebashi", "/knowledge/ono", "/knowledge/kitami", "/knowledge"]) UPDATED[r] = "2026-11-27";
for (const r of ["/knowledge/kasai", "/knowledge/ogaki", "/knowledge/tomakomai", "/knowledge/jiyugaoka", "/knowledge/joetsu", "/knowledge"]) UPDATED[r] = "2026-11-28";
for (const r of ["/knowledge/kariya", "/knowledge/mito", "/knowledge/sasebo", "/knowledge/shimonoseki", "/knowledge/ueno", "/knowledge"]) UPDATED[r] = "2026-11-29";
for (const r of ["/knowledge/aomori", "/knowledge/shimane", "/knowledge/nakano", "/knowledge/tsubame", "/knowledge/ichinoseki", "/knowledge"]) UPDATED[r] = "2026-11-30";
for (const r of ["/knowledge/tahara", "/knowledge/20s", "/knowledge/kofu", "/knowledge/yokkaichi", "/knowledge/marugame", "/knowledge"]) UPDATED[r] = "2026-12-01";
for (const r of ["/knowledge/stalker", "/knowledge/imari", "/knowledge/kaga", "/knowledge/nyuzen", "/knowledge/sakura", "/knowledge"]) UPDATED[r] = "2026-12-02";
for (const r of ["/knowledge/kichijoji", "/knowledge/suginami", "/knowledge/saikon-age", "/knowledge/chiba-station", "/knowledge/numazu", "/knowledge/bungotakada", "/knowledge/fujinomiya", "/knowledge/hokkaido", "/knowledge/obama", "/knowledge/miyama", "/knowledge"]) UPDATED[r] = "2026-12-03";
// 2026-12-04 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/oogata", "/knowledge/shimanto", "/knowledge/ube", "/knowledge/akihabara", "/knowledge/kitasenju", "/knowledge"]) UPDATED[r] = "2026-12-04";
// 2026-12-04 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/income-female-500", "/knowledge/income-male-400", "/knowledge/kanto", "/knowledge/mishima", "/knowledge/asahi-toyama"]) UPDATED[r] = "2026-12-04";
// 2026-12-05 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に3本追加
for (const r of ["/knowledge/inabe", "/knowledge/kurobe", "/knowledge/shiso", "/knowledge"]) UPDATED[r] = "2026-12-05";
// 2026-12-06 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/iwate", "/knowledge/sendai", "/knowledge/ehime", "/knowledge/kanazawa", "/knowledge/himeji", "/knowledge"]) UPDATED[r] = "2026-12-06";
// 2026-12-07 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/morioka", "/knowledge/kurume", "/knowledge/hakodate", "/knowledge/yonago", "/knowledge/dairi-konkatsu", "/knowledge"]) UPDATED[r] = "2026-12-07";
// 2026-12-07 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kousai-kikan", "/knowledge/income-male-1000", "/knowledge/income-male-600", "/knowledge/toshinosa", "/knowledge/mikon-danjohi"]) UPDATED[r] = "2026-12-07";
// 2026-12-08 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に4本追加
for (const r of ["/knowledge/kumagaya", "/knowledge/odawara", "/knowledge/kushiro", "/knowledge/nagaoka", "/knowledge"]) UPDATED[r] = "2026-12-08";
// 2026-12-08 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/narita", "/knowledge/tachikawa", "/knowledge/kawagoe", "/knowledge/machida", "/knowledge/okazaki", "/knowledge"]) UPDATED[r] = "2026-12-08";
// 2026-12-09 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kisarazu", "/knowledge/iwata", "/knowledge/hirosaki", "/knowledge/tajimi", "/knowledge/higashihiroshima", "/knowledge"]) UPDATED[r] = "2026-12-09";
// 2026-12-10 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/ishi", "/knowledge/kangoshi", "/knowledge/yakuzaishi", "/knowledge/freeter", "/knowledge/nyukai-nenrei", "/knowledge"]) UPDATED[r] = "2026-12-10";
// 2026-12-11 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加（職業別）
for (const r of ["/knowledge/keisatsu", "/knowledge/zeirishi", "/knowledge/kyouin", "/knowledge/hoikushi", "/knowledge/nouka", "/knowledge"]) UPDATED[r] = "2026-12-11";
// 2026-12-11 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/souryo", "/knowledge/jieigyou", "/knowledge/koumuin", "/knowledge/income-male-300", "/knowledge/seikonryou-taikaigo"]) UPDATED[r] = "2026-12-11";
// 2026-12-12 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kokusai-kekkon", "/knowledge/omiai-cancel", "/knowledge/kari-kousai-kakuritsu", "/knowledge/shougakukin", "/knowledge/tomobataraki", "/knowledge"]) UPDATED[r] = "2026-12-12";
// 2026-12-12 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kenkyuusha", "/knowledge/mukoyoushi", "/knowledge/shincho", "/knowledge/tenkin", "/knowledge/omiai-warikan"]) UPDATED[r] = "2026-12-12";
// 2026-12-13 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/shinkyuushi", "/knowledge/rigaku-ryouhoushi", "/knowledge/gakureki", "/knowledge/omiai-kekka", "/knowledge/kojinjouhou", "/knowledge"]) UPDATED[r] = "2026-12-13";
// 2026-12-13 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/nobeoka", "/knowledge/izumisano", "/knowledge/fujieda", "/knowledge/ai-konkatsu-jichitai", "/knowledge/biyoushi"]) UPDATED[r] = "2026-12-13";
// 2026-12-14 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/konzen-kosho", "/knowledge/deai-nenrei", "/knowledge/koukaishi", "/knowledge/moukaru", "/knowledge/piano-koushi", "/knowledge"]) UPDATED[r] = "2026-12-14";
// 2026-12-14 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kari-kousai-shuryo", "/knowledge/omiai-temiyage", "/knowledge/omiai-shitsumon", "/knowledge/omiai-shashin-dansei", "/knowledge/30sai"]) UPDATED[r] = "2026-12-14";
// 2026-12-15 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/omiai-moshikomi", "/knowledge/youshi-dansei", "/knowledge/kekkon-fuan-dansei", "/knowledge/wedding-planner", "/knowledge/kari-kousai-kakunin", "/knowledge"]) UPDATED[r] = "2026-12-15";
// 2026-12-15 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/konkatsu-shashin-josei", "/knowledge/konkatsu-tettai-dansei", "/knowledge/konkatsu-line-hindo", "/knowledge/kyabajou", "/knowledge/konkatsu-umakuikanai-josei", "/knowledge"]) UPDATED[r] = "2026-12-15";
// 2026-12-16 深夜4時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/shumi", "/knowledge/ibj-profile", "/knowledge/kekkonsoudanjo-toha", "/knowledge/shinken-kousai", "/knowledge/propose", "/knowledge"]) UPDATED[r] = "2026-12-16";
// 2026-12-16 20:00の回: 競合参考ページ拡張（kwexp）で5本追加（review 1・knowledge 4）
for (const r of ["/review/naresome", "/knowledge/omotesando", "/knowledge/kansai", "/knowledge/saikon-50dai", "/knowledge/engineer", "/knowledge"]) UPDATED[r] = "2026-12-16";
// 2026-12-17 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/community", "/knowledge/jiko-bunseki", "/knowledge/kousui", "/knowledge/futsuu-josei", "/knowledge/saikon-sagashikata", "/knowledge"]) UPDATED[r] = "2026-12-17";
// 2026-12-17 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/batsuichi", "/knowledge/30s-deai", "/knowledge/omiai-50dai", "/knowledge/seikon-hadan", "/knowledge/yurakucho", "/knowledge"]) UPDATED[r] = "2026-12-17";
// 2026-12-18 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/nakoudo-kyoukai", "/knowledge/dousei-nashi", "/knowledge/dousei-kekkon-chigai", "/knowledge/kakamigahara", "/knowledge/akashi", "/knowledge"]) UPDATED[r] = "2026-12-18";
// 2026-12-18 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/shinken-dashin", "/knowledge/kawasaki", "/knowledge/yokosuka", "/knowledge/izumo", "/knowledge/hachioji", "/knowledge"]) UPDATED[r] = "2026-12-18";
// 2026-12-19 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kangoshi-dansei", "/knowledge/taikei-dansei", "/knowledge/onet-superior", "/knowledge/fukuoka-yasui", "/knowledge/nerima", "/knowledge"]) UPDATED[r] = "2026-12-19";
// 2026-12-19 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/anjo", "/knowledge/toyokawa", "/knowledge/fujisawa", "/knowledge/hiratsuka", "/knowledge/sagamihara", "/knowledge"]) UPDATED[r] = "2026-12-19";
// 2026-12-20 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/koshigaya", "/knowledge/takaoka", "/knowledge/katsushika", "/knowledge/20s-dansei", "/knowledge/keieisha", "/knowledge"]) UPDATED[r] = "2026-12-20";
// 2026-12-20 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/handa", "/knowledge/ebina", "/knowledge/kashihara", "/knowledge/hirakata", "/knowledge/tokorozawa", "/knowledge"]) UPDATED[r] = "2026-12-20";
// 2026-12-21 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/yamato", "/knowledge/koto", "/knowledge/matsudo", "/knowledge/higashiosaka", "/knowledge/kaikeishi", "/knowledge"]) UPDATED[r] = "2026-12-21";
// 2026-12-21 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/20s-deai", "/knowledge/kita", "/knowledge/sumida", "/knowledge/bunkyo", "/knowledge/tsuchiura", "/knowledge"]) UPDATED[r] = "2026-12-21";
// 2026-12-22 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/kuwana", "/knowledge/suzuka", "/knowledge/beppu", "/knowledge/roppongi", "/knowledge/ichikawa", "/knowledge"]) UPDATED[r] = "2026-12-22";
// 2026-12-22 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/deai-tokyo", "/knowledge/chokin", "/knowledge/kekkon-sagi", "/knowledge/kenshui", "/knowledge/kure"]) UPDATED[r] = "2026-12-22";
// 2026-12-23 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/omiai-enkyori", "/knowledge/koujou", "/knowledge/itabashi", "/knowledge/urayasu", "/knowledge/chigasaki"]) UPDATED[r] = "2026-12-23";
// 2026-12-23 20:00の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/konkatsu-umakuikanai-dansei", "/knowledge/shikoku", "/knowledge/tondabayashi", "/knowledge/tama", "/knowledge/truck-driver"]) UPDATED[r] = "2026-12-23";
// 2026-12-24 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge に5本追加
for (const r of ["/knowledge/heijitsu-yasumi", "/knowledge/kakemochi", "/knowledge/tohoku", "/knowledge/tokai", "/knowledge/hiseiki-40dai-josei"]) UPDATED[r] = "2026-12-24";
// 2026-12-24 20:00の回: 競合参考ページ拡張（kwexp）で review 1本・knowledge 4本追加
for (const r of ["/review/presia", "/knowledge/shinken-horyu", "/knowledge/kekkon-aseri-josei", "/knowledge/renai-shitakunai-dansei", "/knowledge/omiai-saimoushikomi", "/knowledge"]) UPDATED[r] = "2026-12-24";
// 2026-12-25 深夜2時の回: 競合参考ページ拡張（kwexp）で knowledge 5本追加
for (const r of ["/knowledge/ibj-kameiten", "/knowledge/ibj-counselor", "/knowledge/seikonritsu-40dai-josei", "/knowledge/single-mother-kekkon", "/knowledge/shinken-skinship", "/knowledge"]) UPDATED[r] = "2026-12-25";
// 2026-12-25 20:00の回: 競合参考ページ拡張（kwexp）で knowledge 4本・review 1本追加
for (const r of ["/knowledge/income-male-800", "/knowledge/fukuoka-40dai", "/knowledge/nagoya-40dai", "/knowledge/wakamono-kekkon", "/review/bridal-oasis", "/knowledge"]) UPDATED[r] = "2026-12-25";
// 2026-12-26 20:00の回: 競合参考ページ拡張（kwexp）で knowledge 3本・review 2本追加
for (const r of ["/review/bridal-salon-jiyugaoka", "/review/bridal-bridge", "/knowledge/nenshu-tedori", "/knowledge/kinshi-jikou", "/knowledge/income-male-700", "/knowledge"]) UPDATED[r] = "2026-12-26";
// 2026-12-23 朝③: 平塚（湘南結婚相談室の代表プラン・茅ヶ崎割）・東広島（こいのわの会員登録停止）・岐阜県4ページ（県システム停止）・鈴鹿（募集中イベント）・費用（22社の上限額）
for (const r of ["/knowledge/hiratsuka", "/knowledge/higashihiroshima", "/knowledge/gifu", "/knowledge/tajimi", "/knowledge/ogaki", "/knowledge/kakamigahara", "/knowledge/suzuka", "/knowledge/kagoshima", "/knowledge/cost", "/knowledge"]) UPDATED[r] = "2026-12-23";
// 2026-12-02 12:00 成長ルーチン: ベルロード 競合差分（総額表・FAQ4問）を公式で確認して反映
UPDATED["/review/bellroad"] = "2026-12-02";
const AGENCY_UPDATED: Record<string, string> = {
  "とら婚-横浜オフィス-オタクに寄り添う結婚相談所-オタク婚活なら-a827": "2026-10-29",
  "仙台結婚相談所マリッジサンライズ-ddff": "2026-10-30",
  "とら婚-福岡オフィス-オタクに寄り添う結婚相談所-オタク婚活なら-fea0": "2026-10-30",
  "マリアージュサロン-ブーゼ-6129": "2026-10-30",
  "結婚相談所ハッピーカムカム銀座サロン-becd": "2026-10-31",
  "結婚相談所IBJメンバーズ-神戸店-f92b": "2026-12-22",
  "エンエール-de0c": "2026-10-31",
  "結婚相談所-結婚物語-大阪ベース-53f3": "2026-10-31",
  "みやぎ結婚支援センター-244a": "2026-10-31",
  "結婚相談所ツヴァイ-姫路店-86a6": "2026-11-03",
  "東大阪の結婚相談所Scena-シーナ-IBJ加盟店-f9bd": "2026-11-03",
  "結婚相談所Enishell-小田原-78c7": "2026-11-03",
  "結婚相談-婚活サポート-結愛花-yumeka-7d88": "2026-11-03"
};
// 2026-11-17: 提携先カード（IBJメンバーズ）の IBJ 会員数を更新した店舗ページ（data/lastmod-agency-2026-11-17.json）
for (const s of AGENCY_IBJ_20261117 as string[]) AGENCY_UPDATED[s] = "2026-11-17";
// 2026-12-03: ハッピーカムカム2店（ブランドレビュー /review/happy-comecome/ への導線・恵比寿の公式情報追加・銀座の公式再確認）
for (const s of ["結婚相談所ハッピーカムカム恵比寿サロン-7874", "結婚相談所ハッピーカムカム銀座サロン-becd"]) AGENCY_UPDATED[s] = "2026-12-03";
// 2026-12-30: 直した日にそろえる（神戸店の営業終了と大阪店への統合 12/22、PARTY☆PARTY 神戸 12/5）
AGENCY_UPDATED["結婚相談所IBJメンバーズ-神戸店-f92b"] = "2026-12-22";
AGENCY_UPDATED["IBJMatching-神戸-PARTY☆PARTY-b008"] = "2026-12-05";
// 11/20: スマリッジ 11/19 不正アクセス・サービス一時停止の告知を反映
UPDATED["/review/smartread"] = "2026-11-20";
// 2026-11-22: /compare/ FAQ の確認日（旧 10/14 固定）と各レビューの3社比較表の注記を FEE_CHECKED から出す形に変更。
// 3社比較表のうち改定前の値が残っていた他社列（ツヴァイ・ムスベル・パートナーエージェント・サンマリエ・フィオーレ）を data/fees.ts の値に修正。
// FEE_CHECKED.smartread を最後に公式で照合した 11/15 に更新（/compare/cheap/ の確認日表記が変わる）。/compare/online/ のウェルスマ確認日を 11/16 に修正
for (const r of ["/compare", "/compare/cheap", "/compare/online", "/review/naco-do", "/review/en-konkatsu", "/review/smartread", "/review/partner-agent", "/review/fiore", "/review/sunmarie", "/review/ringbell", "/review/marriage-pro"]) UPDATED[r] = "2026-11-22";
// 2026-11-23: naco-do・サンマリエ・セブン・フィオーレ・スマリッジの料金表見出し（ReviewFacts）の確認日を FEE_CHECKED から出す形に変更
// （4社は公式で再照合し一致。スマリッジは公式がメンテナンス表示のため照合できず 11/15 のまま）。スマリッジ FAQ の 10/14 表記を現状に合わせて修正。
// /compare/sunmarie-vs-musbell/ の確認日3か所を FEE_CHECKED 由来にし、サンマリエの成婚率公表の誤記（非公開）を訂正
for (const r of ["/review/naco-do", "/review/sunmarie", "/review/seven", "/review/fiore", "/review/smartread", "/compare/sunmarie-vs-musbell"]) UPDATED[r] = "2026-11-23";
// 2026-11-25: パートナーエージェント・エン婚活エージェントの料金表見出し（ReviewFacts）と本文の料金確認日を FEE_CHECKED から出す形に変更（公式で再照合し一致）
for (const r of ["/review/partner-agent", "/review/en-konkatsu"]) UPDATED[r] = "2026-11-25";
// 2026-11-26: エン婚活エージェントの全額返金保証規約・FAQ の確認日（10/27 固定）を RULE_CHECKED から出す形に変更（公式で照合し一致・訂正なし）
for (const r of ["/review/en-konkatsu", "/knowledge/yamaguchi"]) UPDATED[r] = "2026-11-26";
// 2026-11-26: /knowledge/kaiyaku/ のムスベルのクーリング・オフ14日（9/22 固定）を公式で照合し一致、確認日を RULE_CHECKED から表示
UPDATED["/knowledge/kaiyaku"] = "2026-11-26";
// 2026-11-27: /review/mars-cafe/ 基本情報の年齢層「公表なし」は誤り→公式FAQ（20〜60代・30〜45歳が多い）に訂正（0:00受け皿強化・事実訂正）
UPDATED["/review/mars-cafe"] = "2026-11-27";
// 2026-11-27: /review/seven/ 成婚実績89組（公式トップでは非表示のコメント内の値）→表示中の画像の798組（2014年創業〜2026年6月）に、ヘッダーの BIU 表記（現行ヘッダーに無し）を削除（事実訂正）
UPDATED["/review/seven"] = "2026-11-27";
// 2026-11-27: エン婚活エージェントの料金を公式で再照合し一致→FEE_CHECKED を 11-27 に（料金確認日を出す比較ページも追従）。/knowledge/cost/ の「8月16日に再確認」の直書きを
// FEE_CHECKED 由来に（スマリッジは公式メンテナンス表示のため 11/15 のまま・一時停止の注記を追加）。/knowledge/seikon-ritsu/ とエンのレビューの成婚率の記載を公式で照合し訂正（RATE_CHECKED）
for (const r of ["/knowledge/cost", "/knowledge/seikon-ritsu", "/review/en-konkatsu", "/compare", "/compare/cheap", "/compare/online"]) UPDATED[r] = "2026-11-27";
// 2026-11-28: /review/en-konkatsu/ 基本情報の年齢層「公表なし」は誤り→公式「会員データ」の年齢比（男女別・年代別）に訂正（0:00受け皿強化・事実訂正）
UPDATED["/review/en-konkatsu"] = "2026-11-28";
// 2026-11-28: パートナーエージェントの成婚率「27%（2022年10月〜2023年3月）」は公式の現行表示と不一致→公式「成婚率へのこだわり」の 21.7%（2023年4月〜2024年3月）に訂正（RATE_CHECKED）
for (const r of ["/knowledge/seikon-ritsu", "/review/partner-agent"]) UPDATED[r] = "2026-11-28";
// 2026-11-29: パートナーエージェントの成婚率 21.7%・49.8% を公式で再確認（RATE_CHECKED 11-29）。/knowledge/seikon-ritsu/ FAQ の 9/22 確認の直書きを RATE_CHECKED 由来に・21.7% を併記。/review/partner-agent/ の旧表記61.4%の注記を是正
for (const r of ["/knowledge/seikon-ritsu", "/review/partner-agent"]) UPDATED[r] = "2026-11-29";
// 2026-11-28 12:00: ウェルスマ 有料オプション4種・営業時間/定休日FAQ・Trustindex 175件・IBJ 229件（公式/各媒体 11/28確認）
UPDATED["/review/wellsma"] = "2026-11-28";
// 2026-11-30: スマリッジは公式が引き続きメンテナンス表示（第一報のまま）→告知の確認日を 11/30 に。IBJメンバーズ・ムスベルの料金を公式で再照合し一致→FEE_CHECKED 11-30
// （/compare/ibj-vs-musbell/ の 8/3・10/23 直書きを FEE_CHECKED 由来に。ムスベルの確認日を出す比較ページ・サンマリエのレビュー・/compare/cheap/ も追従）。
// /knowledge/seikon-ritsu/ の P!っと・ベルロード（8/6）・IBJメンバーズ（1月）を公式で照合し一致→RATE_CHECKED 11-30。/knowledge/kaiyaku/ のムスベル 9/22 直書きを RULE_CHECKED 由来に（11-30 再照合）
for (const r of ["/review/smartread", "/compare/ibj-vs-musbell", "/compare/cheap", "/compare/sunmarie-vs-musbell", "/compare/tulip-vs-musbell", "/compare/musbell-vs-ringbell", "/review/sunmarie", "/knowledge/seikon-ritsu", "/knowledge/kaiyaku"]) UPDATED[r] = "2026-11-30";
// 2026-12-01: /knowledge/seikon-ritsu/ の確認日が古い5社を公式で照合（RATE_CHECKED 12-01）。naco-do の 41.3%（7/5）は公式で確認できず非公表に訂正（/review/naco-do/ の旧値の併記も削除）。
// ウェルスマ 86.1% の定義（2025年の成婚退会者のうち1年以内に成婚した割合）・ブライダルチューリップ 60%以上の注記の範囲を是正。ヒーローマリッジ・セブンは非公表で一致
for (const r of ["/knowledge/seikon-ritsu", "/review/naco-do", "/review/hero-marriage"]) UPDATED[r] = "2026-12-01";
// 2026-12-01: 施主 mi26rock「aで」（kwexp の判断のお願い A）：リングベルの20代割 22,000→20,000円・男性の入会資格の上限 44→49歳（公式 FAQ・/price/20s で照合）、山梨の対象相談所一覧PDFのリンク切れ→令和8年11月12日時点版（18件・認証4件は同じ）
for (const r of ["/review/ringbell", "/knowledge/40s", "/knowledge/50s", "/knowledge/senior", "/knowledge/tekireiki", "/compare/musbell-vs-ringbell", "/knowledge/yamanashi"]) UPDATED[r] = "2026-12-01";
for (const r of ["/review/pitto"]) UPDATED[r] = "2026-12-02"; // 0:00受け皿強化 12/2: IBJ会員数7月末値・支払方法/成婚の定義FAQ
// 2026-12-02: 5社（フォリパートナー・エクセレンス青山・Code For Marriage・サンマリエ・フィオーレ）の料金・成婚率・会員数・店舗数を公式で照合（FEE_CHECKED/RATE_CHECKED 12-02）。
// フォリの成婚率の算出期間表記を2025年12月〜2026年12月に、エクセレンスの男性ラグジュアリーのお見合い料（5名以降8,800円）、CfMの成婚者インタビュー3件、サンマリエ22店舗・seikon-ritsu の 1年以内成婚率86.3%（非公表は誤り）、
// フィオーレ16店舗・12月のキャンペーン。ブライダルチューリップの期間の注記の範囲を /review/・/compare/tulip-vs-musbell/・/mens/ でも是正（saburo-2 の判断）
for (const r of ["/review/folli-partner", "/compare/folli-vs-musbell", "/review/excellence-aoyama", "/review/code-for-marriage", "/review/sunmarie", "/compare/sunmarie-vs-musbell", "/compare/cheap", "/review/musbell", "/review/fiore", "/concierge", "/knowledge/seikon-ritsu", "/review/bridal-tulip", "/compare/tulip-vs-musbell", "/mens", ""]) UPDATED[r] = "2026-12-02";
// 2026-12-02: 提携済み・未設置だったASPリンクの設置（PR枠・支給コードそのまま）。tomomi-2 分（norikae・marriage-pro・en-konkatsu・single-mother/father・40s・how-to-choose）と saburo-2 分（cheap・online・20s・kochi）
for (const r of ["/knowledge/norikae", "/review/marriage-pro", "/review/en-konkatsu", "/knowledge/single-mother", "/knowledge/single-father", "/knowledge/40s", "/knowledge/how-to-choose", "/compare/cheap", "/compare/online", "/knowledge/20s", "/knowledge/kochi"]) UPDATED[r] = "2026-12-02";
// 2026-12-03: 子持ち婚・R婚・田舎婚・ピュア婚（シュタインズ株式会社・A8提携）のレビューを新設。料金・利用規約・特商法表記・会社情報を4公式サイトで確認。
// バナー設置済みの single-mother・single-father・40s・20s・kochi と 50s から各レビューへの導線を追加
for (const r of ["/review/komochikon", "/review/rkon", "/review/inakakon", "/review/purekon", "/knowledge/single-mother", "/knowledge/single-father", "/knowledge/40s", "/knowledge/50s", "/knowledge/20s", "/knowledge/kochi"]) UPDATED[r] = "2026-12-03";
// 2026-12-03: ASP提携5社の受け皿新設（見直しの窓口・はじめての窓口は同一運営のため1ページ）と、導線を足したページ
for (const r of ["/review/minaoshi-madoguchi", "/review/kekkon-hikaku-net", "/review/mirayu", "/review/happy-comecome", "/knowledge/norikae", "/knowledge/how-to-choose", "/knowledge/kaiyaku", "/knowledge/hyogo-deai", "/compare/cheap"]) UPDATED[r] = "2026-12-03";
// 2026-12-04: 確認日の古い3社を公式と照合。マーズカフェ（料金一致・成婚STORY 124件目）・ウェルスマ（料金一致・プラン変更は「原則不可」に変わったため FAQ を訂正）・流山おおたかの森（料金一致・2026年の成婚率 72.2%→70.1%〈11月現在〉）
for (const r of ["/review/mars-cafe", "/review/wellsma", "/review/nagareyama-otakanomori", "/knowledge/seikon-ritsu"]) UPDATED[r] = "2026-12-04";
// 2026-12-05: nikoブライダル・ツヴァイ・オーネット・マリッジプロの料金と実績を公式で照合（値は一致・確認日更新）。オーネットはプレステージの成婚料（超親切コーディネート利用時）と交際休止中の月会費の説明を公式どおりに補足。スマリッジは停止告知の継続を確認
for (const r of ["/review/niko-bridal", "/review/zwei", "/review/onet", "/review/marriage-pro", "/review/smartread"]) UPDATED[r] = "2026-12-05";
// 2026-12-05: IBJ Matching（旧PARTY☆PARTY・A8提携 12/4 設置）の受け皿を新設＋IBJメンバーズから導線
for (const r of ["/review/ibj-matching", "/review/ibj-members"]) UPDATED[r] = "2026-12-05";
// 2026-12-06 0:00受け皿強化: サンマリエ 年齢層「公式に公表なし」は誤り→公式「会員データ・成婚実績」の2024年度実績に是正
UPDATED["/review/sunmarie"] = "2026-12-06";
// 2026-12-06 朝③: 料金7社の公式照合（FEE_CHECKED 12/6）。naco-do はキャンペーン期間延長の是正。料金確認日を FEE_CHECKED から出すページ
for (const r of ["/review/naco-do", "/review/seven", "/review/partner-agent", "/compare", "/compare/cheap", "/compare/online", "/compare/tulip-vs-musbell"]) UPDATED[r] = "2026-12-06";
// 2026-12-07 朝③: 料金7社の公式照合（FEE_CHECKED 12/7）。IBJメンバーズは12/4リニューアル後の改定料金に是正（掲載ページ・総額試算）。スマリッジは停止告知継続（12/7確認）
for (const r of ["", "/review/ibj-members", "/review/en-konkatsu", "/review/musbell", "/review/excellence-aoyama", "/review/code-for-marriage", "/review/sunmarie", "/review/folli-partner", "/review/smartread", "/review/pitto", "/compare", "/compare/cheap", "/compare/ibj-vs-musbell", "/compare/online", "/compare/sunmarie-vs-musbell", "/compare/musbell-vs-ringbell", "/compare/tulip-vs-musbell", "/mens", "/knowledge/cost", "/knowledge/renmei"]) UPDATED[r] = "2026-12-07";
// 2026-12-07(2): サンマリエ・naco-do の title 月を【2026年12月】に（施主承認 A）。前に本文の事実を公式で再確認：サンマリエ 22→23店舗（公式 /store/）、naco-do 年齢層「公表なし」→会員データ（2022年12月時点）・インタビュー37→50件・キャンペーン受付終了
for (const r of ["/review/sunmarie", "/review/naco-do", "/compare/cheap", "/compare/sunmarie-vs-musbell", "/compare", "/compare/online", "/knowledge/seikon-ritsu"]) UPDATED[r] = "2026-12-07";
// 2026-12-08 朝③: naco-do の「後から費用が発生することはない」（公式の明記として掲載）を公式ドメイン全体・利用規約・料金画像で確認できず削除。
// 料金8社（マーズカフェ・ウェルスマ・流山・リングベル・niko・ツヴァイ・オーネット・マリッジプロ）は公式と一致（FEE_CHECKED 12/8）。スマリッジは停止告知継続（12/8確認）
for (const r of ["/review/naco-do", "/review/smartread", "/review/marriage-pro", "/review/ringbell", "/review/mirayu", "/review/partner-agent", "/review/kekkon-hikaku-net", "/review/fiore", "/review/sunmarie", "/compare", "/compare/cheap", "/compare/musbell-vs-ringbell", "/compare/online"]) UPDATED[r] = "2026-12-08";
// 2026-12-08 12:00: /review/seven/ 会員数（IBJ約10.9万＋SCRUM約6.7万）・LINE特典12月末変更予告・退会FAQ・無料入会説明の実施数を追記
UPDATED["/review/seven"] = "2026-12-08";
// 2026-12-09 朝③: 料金7社（フィオーレ・セブン・チューリップ・ベルロード・P!っと・ヒーロー・パートナーエージェント）は公式と一致（FEE_CHECKED 12/9）。
// ヒーローマリッジは成婚料の割引条件の記載を公式表記に訂正。スマリッジは停止告知継続（12/9確認）。料金確認日を FEE_CHECKED から出すページも更新
for (const r of ["/review/fiore", "/review/hero-marriage", "/review/smartread", "/review/seven", "/review/partner-agent", "/compare", "/compare/cheap", "/compare/online", "/compare/tulip-vs-musbell"]) UPDATED[r] = "2026-12-09";
// 2026-12-11 朝③: 料金9社（エン婚活・ムスベル・エクセレンス青山・CFM・サンマリエ・フォリ・IBJメンバーズ・naco-do・ヒーロー）は公式と一致（FEE_CHECKED 12/11）。
// ヒーローマリッジに公式の乗り換え特典・返金保証の条件6項目を追記。8社のレビュー本文の料金確認日の直書きを FEE_CHECKED 由来に。スマリッジは停止告知継続（12/11確認）
for (const r of ["/review/ibj-members", "/review/en-konkatsu", "/review/musbell", "/review/excellence-aoyama", "/review/code-for-marriage", "/review/sunmarie", "/review/folli-partner", "/review/naco-do", "/review/hero-marriage", "/review/smartread", "/review/komochikon", "/review/rkon", "/review/inakakon", "/review/purekon", "/compare", "/compare/cheap", "/compare/ibj-vs-musbell", "/compare/online", "/compare/sunmarie-vs-musbell", "/compare/musbell-vs-ringbell", "/compare/tulip-vs-musbell", "/knowledge/cost"]) UPDATED[r] = "2026-12-11";
// 2026-12-11 12:00③: パートナーエージェントに公式の入会後プロセス（8段階）・出会い方9種類・入会資格と必要書類（FAQ2）を追記
for (const r of ["/review/partner-agent"]) UPDATED[r] = "2026-12-11";
// 2026-12-12 朝③: 料金10社（マーズカフェ・ウェルスマ・流山・リングベル・niko・ツヴァイ・オーネット・マリッジプロ・チューリップ・セブン）を公式で照合（FEE_CHECKED 12/12）。
// マリッジプロは公式 price の 12/11 更新で乗換えプランの掲載がなくなったため外した。8社のレビュー本文の料金確認日の直書きを FEE_CHECKED 由来に。スマリッジ停止告知継続（12/12確認）
for (const r of ["/review/marriage-pro", "/review/wellsma", "/review/nagareyama-otakanomori", "/review/ringbell", "/review/niko-bridal", "/review/zwei", "/review/onet", "/review/bridal-tulip", "/review/seven", "/review/smartread", "/compare", "/compare/cheap", "/compare/online", "/compare/tulip-vs-musbell", "/compare/musbell-vs-ringbell", "/knowledge/renmei"]) UPDATED[r] = "2026-12-12";
// 2026-12-13 朝③: 料金4社（ベルロード・P!っと・パートナーエージェント・フィオーレ）を公式で照合し一致（FEE_CHECKED 12/13。P!っとのレビューは確認日の直書きのため据え置き）。/compare/cheap/ のフィオーレ注記の旧コース名・月会費を公式の現行コースに訂正。
// ベルロードのレビュー本文の料金確認日の直書きを FEE_CHECKED 由来に。スマリッジ停止告知継続（12/13確認）
for (const r of ["/review/bellroad", "/review/partner-agent", "/review/fiore", "/review/smartread", "/compare", "/compare/cheap", "/compare/tulip-vs-musbell", "/compare/musbell-vs-ringbell"]) UPDATED[r] = "2026-12-13";
// 2026-12-14 朝③: 料金9社（エン婚活・ムスベル・エクセレンス青山・CFM・サンマリエ・フォリ・IBJメンバーズ・naco-do・ヒーロー）を公式で照合し一致（FEE_CHECKED 12/14）。
// naco-do の入会金0円キャンペーン（12/11〜12/19予約分）を是正。/compare/cheap/ の流山（仲人歴24年）・ヒーロー（成婚料50%の条件）・P!っと（違約金）・naco-do（中途解約の精算）の注記を公式表記に訂正。
// 流山・P!っとのレビューも同じ訂正。スマリッジ停止告知継続（12/14確認）
for (const r of ["/review/en-konkatsu", "/review/musbell", "/review/excellence-aoyama", "/review/code-for-marriage", "/review/sunmarie", "/review/folli-partner", "/review/ibj-members", "/review/naco-do", "/review/hero-marriage", "/review/nagareyama-otakanomori", "/review/pitto", "/review/smartread", "/compare", "/compare/cheap", "/compare/online", "/compare/ibj-vs-musbell", "/compare/sunmarie-vs-musbell", "/compare/musbell-vs-ringbell", "/compare/tulip-vs-musbell", "/knowledge/cost"]) UPDATED[r] = "2026-12-14";
for (const r of ["/review/fiore", "/review/folli-partner", "/review/excellence-aoyama", "/review/bridal-tulip", "/review/mars-cafe"]) UPDATED[r] = "2026-12-14";
// 2026-12-14: シュタインズの5ブランド（お酒婚・ペット婚・セレブ婚・ヲタ婚・ぽちゃ婚）とPhotojoy・エンスポーツ・エンジェルのレビューを新設（公式で12/14確認）。
// 既存4ブランドのレビューは姉妹ブランドへのリンクと運営会社の節を更新。ブライダルチューリップは白衣コンの提携リンクを追加
for (const r of ["/review/osakekon", "/review/petkon", "/review/celebkon", "/review/otakon", "/review/pochakon", "/review/photojoy", "/review/ensports", "/review/angel", "/review/komochikon", "/review/rkon", "/review/inakakon", "/review/purekon", "/review/bridal-tulip", "/knowledge/income-male-1000", "/knowledge/akihabara", "/compare/online"]) UPDATED[r] = "2026-12-14";
// 2026-12-15 0:00受け皿強化: スマリッジ jm-h 口コミ10件目を加えて集計を更新
UPDATED["/review/smartread"] = "2026-12-15";
// 2026-10-21: 打ち手3（10/21再計測で動かず）＝TOP・/compare/・/compare/cheap/ から各レビューへのアンカーを「社名＋口コミ・評判」に

// 2026-12-15 12:00成長ルーチン: ウェルスマ（IBJ口コミ234件・直近10件の傾向・Trustindex 177件）
UPDATED["/review/wellsma"] = "2026-12-15";
// 2026-12-15 12:00成長ルーチン: マリッジプロ（公式の成婚者インタビュー55本の集計）
UPDATED["/review/marriage-pro"] = "2026-12-15";
// 2026-12-16 朝③: 料金5社（ウェルスマ・ベルロード・P!っと・パートナーエージェント・フィオーレ）を公式で照合し一致（FEE_CHECKED 12/16）。トップのP!っとの月会費7,700円〜→11,000円〜、
// /compare/cheap/ のP!っとのお見合い料（基準のエントリープランは5,500円/回）を是正。パートナーエージェントに12月のキャンペーンと乗換特典、P!っとに実施中の特典を追記。
// 12/14新設の review 8本を公式で再照合（料金は一致、シュタインズの会員数・マッチング件数を更新）。受付を終えたイベントを「受付中」としていた6ページを是正
for (const r of ["", "/compare", "/compare/cheap", "/compare/online", "/mens", "/review/wellsma", "/review/bellroad", "/review/pitto", "/review/partner-agent", "/review/fiore", "/review/osakekon", "/review/petkon", "/review/celebkon", "/review/otakon", "/review/pochakon", "/review/photojoy", "/review/ensports", "/review/angel", "/knowledge/cost", "/knowledge/renmei", "/knowledge/kanazawa", "/knowledge/kitami", "/knowledge/tomakomai", "/knowledge/obihiro", "/knowledge/kitakyushu", "/knowledge/kakogawa"]) UPDATED[r] = "2026-12-16";
// 2026-12-17 朝③: 料金8社を公式で照合し一致（FEE_CHECKED 12/17）。岡山・熊本・香川・石川のセンターのシステム停止を8ページに追記、金沢のイベントの受付状況、
// セブンのLINE特典（IBJオンラインは3か月4,500円）、ヒーローマリッジの模擬お見合い（7,700円）を是正
for (const r of ["/review/naco-do", "/review/seven", "/review/hero-marriage", "/review/kekkon-hikaku-net", "/review/musbell", "/review/excellence-aoyama", "/review/code-for-marriage", "/review/sunmarie", "/review/folli-partner", "/review/ibj-members", "/compare", "/compare/cheap", "/knowledge/okayama", "/knowledge/kurashiki", "/knowledge/kumamoto", "/knowledge/takamatsu", "/knowledge/marugame", "/knowledge/kanazawa", "/knowledge/ishikawa", "/knowledge/kaga", "/knowledge/ai-konkatsu-jichitai"]) UPDATED[r] = "2026-12-17";
// 2026-12-17 朝③(2): 新潟・富山・三重・鳥取・島根・静岡・鹿児島・宮崎・長野のセンターのシステム停止を24ページに追記
for (const r of ["/knowledge/ehime", "/knowledge/niigata", "/knowledge/nagaoka", "/knowledge/joetsu", "/knowledge/tsubame", "/knowledge/toyama", "/knowledge/asahi-toyama", "/knowledge/kurobe", "/knowledge/nyuzen", "/knowledge/mie", "/knowledge/inabe", "/knowledge/yokkaichi", "/knowledge/tottori", "/knowledge/yonago", "/knowledge/shimane", "/knowledge/numazu", "/knowledge/mishima", "/knowledge/iwata", "/knowledge/fujinomiya", "/knowledge/kagoshima", "/knowledge/miyazaki", "/knowledge/nagano", "/knowledge/matsumoto", "/knowledge/shiojiri", "/knowledge/ueda"]) UPDATED[r] = "2026-12-17";
// 2026-12-17 12:00成長: 12/3・12/5 新設の受け皿5本とエン婚活の差分反映（IBJ Matching は12/9改定後の規約で再確認）＋関連ページからの内部リンク
for (const r of ["/review/ibj-matching", "/review/happy-comecome", "/review/mirayu", "/review/kekkon-hikaku-net", "/review/minaoshi-madoguchi", "/review/en-konkatsu", "/review/excellence-aoyama", "/knowledge/kekkonsoudanjo-toha", "/knowledge/shumi", "/knowledge/community", "/knowledge/himeji", "/knowledge/omotesando"]) UPDATED[r] = "2026-12-17";
// 2026-12-18 12:00成長: naco-do（返金保証の6条件・中途解約の精算・サポート体制・お見合いの違約金・みん評64件）とサンマリエ（23店舗の内訳・男性年収・セット料金と総額・みん評163件・「ひどい」の節）の差分反映
for (const r of ["/review/naco-do", "/review/sunmarie"]) UPDATED[r] = "2026-12-18";
// 2026-12-20 朝③: naco-do 冬の入会金0円キャンペーン（12/11〜12/19予約分）を終了表記に（公式トップ 12/20 確認・延長なし）
UPDATED["/review/naco-do"] = "2026-12-20";
// 2026-12-20 朝③: 島根（12/17 停止長期化・はぴこ交流サロン通常）・宮崎（12/14 有効期限延長・停止前の申込み無効）を停止告知に反映
for (const r of ["/knowledge/shimane", "/knowledge/izumo", "/knowledge/miyazaki"]) UPDATED[r] = "2026-12-20";
// 2026-12-19 朝③: 岡山県の12/18更新（日時未定のお引合せ・チャット停止中の連絡先交換・相談受付・年末年始）を停止告知に反映
for (const r of ["/knowledge/okayama", "/knowledge/kurashiki"]) UPDATED[r] = "2026-12-19";
// 2026-12-19 12:00成長: pitto（活動期間・親の相談・お見合いと交際終了の連絡・メディア掲載・口コミ媒体の再確認）とベルロード（Googleマップ彦根店7件・審査日数・都道府県別会員数の照会）
for (const r of ["/review/pitto", "/review/bellroad"]) UPDATED[r] = "2026-12-19";
// 2026-12-22 0:00受け皿強化: IBJメンバーズ（神戸店の統合・会員数・公表値・みん評の集計）
for (const r of ["/review/ibj-members", "/compare/ibj-vs-musbell"]) UPDATED[r] = "2026-12-22";
// 2026-12-22 朝③: 停止告知（熊本の12/22更新・富山の年末年始・香川県サイトのリニューアルに伴うURL差し替え）と、IBJメンバーズ神戸店の営業終了の注記
for (const r of [
  "/knowledge/kumamoto", "/knowledge/toyama", "/knowledge/asahi-toyama", "/knowledge/kurobe", "/knowledge/nyuzen", "/knowledge/takaoka",
  "/knowledge/takamatsu", "/knowledge/marugame", "/knowledge/income-male-400", "/knowledge/income-male-600", "/knowledge/20s-dansei", "/area/kobe",
]) UPDATED[r] = "2026-12-22";
// 2026-12-25 朝③: 山口県センターのシステム停止（3ページ）・下関市の補助金エントリー終了・連盟の加盟状況7社・フィオーレの年代別成婚率の注記・愛媛/熊本/岩手/富山の停止告知の更新
for (const r of ["/knowledge/yamaguchi", "/knowledge/shimonoseki", "/knowledge/ube", "/knowledge/renmei", "/knowledge/40s", "/knowledge/50s", "/review/fiore", "/knowledge/ai-konkatsu-jichitai", "/knowledge/hiseiki-40dai-josei", "/knowledge/shikoku", "/knowledge/ehime", "/knowledge/kumamoto", "/knowledge/suzuka", "/knowledge/single-mother", "/knowledge"]) UPDATED[r] = "2026-12-25";
// 2026-12-25 0:00受け皿強化
for (const r of ["/review/bridal-tulip", "/review/folli-partner"]) UPDATED[r] = "2026-12-25";
// 2026-12-27 0:00受け皿強化③: マリッジプロ（IBJクチコミ37件・2025年報告・受賞・カウンセラー体制の表記）
UPDATED["/review/marriage-pro"] = "2026-12-27";
// 2026-12-27 深夜4時の回: 競合参考ページ拡張（kwexp）で knowledge 5本追加
for (const r of ["/knowledge/omiai-30dai", "/knowledge/saikon-30dai", "/knowledge/nagoya-30dai", "/knowledge/iryou-jujisha", "/knowledge/shiriai", "/knowledge"]) UPDATED[r] = "2026-12-27";
// 2026-12-27 朝③: 公式料金との不一致2件（名古屋40代・50代のお見合い）、医師の未婚率、日本仲人協会の公式サイト、期限を過ぎた催しの表示、鳥取・山形・宮崎の停止告知を是正
for (const r of ["/knowledge/nagoya-40dai", "/knowledge/omiai-50dai", "/knowledge/kuwana", "/knowledge/ishi", "/knowledge/kojinjouhou", "/knowledge/konzen-kosho", "/knowledge/omiai-temiyage", "/knowledge/nobeoka", "/knowledge/akashi", "/knowledge/kanazawa", "/knowledge/kure", "/knowledge/tsukuba", "/knowledge/miki", "/knowledge/ono", "/knowledge/takasaki", "/knowledge/sendai", "/knowledge/fujinomiya", "/knowledge/tachikawa", "/knowledge/ota", "/knowledge/kitakyushu", "/knowledge/fukuoka-yasui", "/knowledge/ebina", "/knowledge/kakamigahara", "/knowledge/hirosaki", "/knowledge/hachinohe", "/knowledge/aomori", "/knowledge/tottori", "/knowledge/yonago", "/knowledge/yamagata", "/knowledge/miyazaki"]) UPDATED[r] = "2026-12-27";
// 2026-12-27 20:00の回: 競合参考ページ拡張（kwexp）で3本追加
for (const r of ["/knowledge/35sai-dansei", "/knowledge/fukuoka-20dai", "/compare/sunmarie-vs-ibj-members"]) UPDATED[r] = "2026-12-27";
// 2026-12-28 深夜2時の回: 競合参考ページ拡張（kwexp）で4本追加
for (const r of ["/knowledge/shika-ishi", "/knowledge/seikonryou", "/knowledge/kudanshita", "/review/yumi-bridal", "/knowledge"]) UPDATED[r] = "2026-12-28";
// 2026-12-28 朝③: 国税庁 民間給与実態統計調査を令和7年分に（年収の5ページ）、千代田区の未婚率を令和7年国勢調査に、青森・出雲の締切、フィオーレのキャンペーン終了日、島根・三重の停止告知に年末年始の休み
for (const r of ["/knowledge/income-male-400", "/knowledge/income-male-600", "/knowledge/income-male-700", "/knowledge/income-male-800", "/knowledge/income-female-500", "/knowledge/akihabara", "/knowledge/aomori", "/knowledge/izumo", "/knowledge/shimane", "/knowledge/mie", "/review/fiore"]) UPDATED[r] = "2026-12-28";
// 2026-12-28 20:00の回: 競合参考ページ拡張（kwexp）で4本追加
for (const r of ["/knowledge/birumen", "/knowledge/nenmatsu-nenshi", "/knowledge/omiai-oya", "/review/ritomari", "/knowledge"]) UPDATED[r] = "2026-12-28";
// 2026-12-29 朝③: フィオーレのキャンペーン（12/28終了→お年玉）、青森（12/29の回を外す）・出雲（ふらっとカフェ追加）、停止告知（熊本・石川）、成婚料ページの注記
for (const r of ["/review/fiore", "/knowledge/aomori", "/knowledge/izumo", "/knowledge/kumamoto", "/knowledge/ishikawa", "/knowledge/kanazawa", "/knowledge/kaga", "/knowledge/seikonryou", "/knowledge/20s-dansei"]) UPDATED[r] = "2026-12-29";// 2026-12-29 朝③追加: 終了した催しの表記の更新と次回の募集（各公式で確認）
for (const r of ["/knowledge/okazaki", "/knowledge/sendai", "/knowledge/miki", "/knowledge/ono", "/knowledge/kanazawa", "/knowledge/asahi", "/knowledge/bungotakada", "/knowledge/fujinomiya", "/knowledge/fukui", "/knowledge/gunma", "/knowledge/hokkaido", "/knowledge/kushiro", "/knowledge/ichinomiya", "/knowledge/ichinoseki", "/knowledge/inabe", "/knowledge/kofu", "/knowledge/kumagaya", "/knowledge/kurashiki", "/knowledge/maebashi", "/knowledge/mishima", "/knowledge/mito", "/knowledge/miyazaki", "/knowledge/nagaoka", "/knowledge/numazu", "/knowledge/sasebo", "/knowledge/setagaya", "/knowledge/shimanto", "/knowledge/shiso", "/knowledge/tahara", "/knowledge/takasaki", "/knowledge/tomakomai", "/knowledge/kitami", "/knowledge/tome", "/knowledge/toyooka", "/knowledge/tsukuba", "/knowledge/ueda", "/knowledge/wakayama", "/knowledge/chikugo", "/knowledge/kitakyushu", "/knowledge/nagoya-40dai", "/knowledge/yokkaichi", "/knowledge/marugame", "/knowledge/kochi", "/knowledge/tochigi", "/knowledge/oogata", "/knowledge/tottori", "/knowledge"]) UPDATED[r] = "2026-12-29";
// 2026-12-31 0:00受け皿強化③: naco-do（のりかえ割の是正・受賞歴・支払い方法・相談の頻度）とみらいゆ（成婚料の支払い時期・お見合いの場所・流れ）
for (const r of ["/review/naco-do", "/review/mirayu"]) UPDATED[r] = "2026-12-31";
// 2026-12-31 朝ルーチン③: 高知・四万十に高知県のホームページで募集中のイベントを追記
for (const r of ["/knowledge/kochi", "/knowledge/shimanto"]) UPDATED[r] = "2026-12-31";
const STATIC_ROUTES = [
  "", "/faq", "/compare",
  "/compare/musbell-vs-ringbell", "/compare/tulip-vs-musbell", "/compare/folli-vs-musbell",
  "/compare/ibj-vs-musbell", "/compare/sunmarie-vs-musbell",
  "/review/en-konkatsu", "/review/fiore", "/review/marriage-pro", "/review/mars-cafe",
  "/review/musbell", "/review/naco-do", "/review/onet", "/review/partner-agent",
  "/review/ringbell", "/review/seven", "/review/smartread", "/review/sunmarie",
  "/review/zwei", "/review/wellsma", "/review/hero-marriage", "/review/bridal-tulip",
  "/review/folli-partner", "/review/excellence-aoyama", "/review/ibj-members",
  "/review/pitto", "/review/bellroad", "/compare/online", "/compare/30s",
  "/review/minaoshi-madoguchi", "/review/kekkon-hikaku-net", "/review/mirayu", "/review/happy-comecome",
  "/review/komochikon", "/review/rkon", "/review/inakakon", "/review/purekon",
  "/review/ibj-matching",
  "/review/osakekon", "/review/petkon", "/review/celebkon", "/review/otakon", "/review/pochakon",
  "/review/photojoy", "/review/ensports", "/review/angel",
  "/about", "/editorial-policy", "/knowledge", "/knowledge/cost",
  "/knowledge/how-to-choose", "/knowledge/flow", "/knowledge/seikon-ritsu",
  "/knowledge/kaiyaku",
  "/knowledge/renmei",
  "/knowledge/tekireiki", "/knowledge/50s", "/knowledge/senior", "/knowledge/saikon", "/knowledge/shibetsu-saikon",
  "/knowledge/single-father", "/knowledge/deaiba", "/knowledge/hyogo-deai",
  "/knowledge/single-mother", "/knowledge/jieikan", "/knowledge/mie", "/knowledge/ishikawa", "/knowledge/akita",
  "/knowledge/okinawa", "/knowledge/oita", "/knowledge/okayama", "/knowledge/nagano", "/knowledge/niigata",
  "/knowledge/kagoshima", "/knowledge/fukuchiyama", "/knowledge/takamatsu", "/knowledge/nagasaki", "/knowledge/saga",
  "/knowledge/kumamoto", "/knowledge/gifu", "/knowledge/yamanashi", "/knowledge/obihiro", "/knowledge/matsumoto",
  "/knowledge/tochigi", "/knowledge/gunma", "/knowledge/miyazaki", "/knowledge/yamagata", "/knowledge/iwaki",
  "/knowledge/fukui", "/knowledge/shiga", "/knowledge/tokushima", "/knowledge/toyama", "/knowledge/kochi",
  "/knowledge/ueda", "/knowledge/toyooka", "/knowledge/hachinohe", "/knowledge/miai-renai", "/knowledge/asahi",
  "/knowledge/miki", "/knowledge/40s", "/knowledge/kakogawa", "/knowledge/takasaki", "/knowledge/tsukuba",
  "/knowledge/norikae",
  "/knowledge/tottori", "/knowledge/yamaguchi", "/knowledge/ota", "/knowledge/chikugo", "/knowledge/nakatsu",
  "/knowledge/kitakyushu", "/knowledge/kurashiki", "/knowledge/tome", "/knowledge/setagaya", "/knowledge/shiojiri",
  "/knowledge/wakayama", "/knowledge/ichinomiya", "/knowledge/maebashi", "/knowledge/ono", "/knowledge/kitami",
  "/knowledge/kasai", "/knowledge/ogaki", "/knowledge/tomakomai", "/knowledge/jiyugaoka", "/knowledge/joetsu",
  "/knowledge/kariya", "/knowledge/mito", "/knowledge/sasebo", "/knowledge/shimonoseki", "/knowledge/ueno",
  "/knowledge/aomori", "/knowledge/shimane", "/knowledge/nakano", "/knowledge/tsubame", "/knowledge/ichinoseki",
  "/knowledge/tahara", "/knowledge/20s", "/knowledge/kofu", "/knowledge/yokkaichi", "/knowledge/marugame",
  "/knowledge/stalker", "/knowledge/imari", "/knowledge/kaga", "/knowledge/nyuzen", "/knowledge/sakura",
  "/knowledge/kichijoji", "/knowledge/suginami", "/knowledge/saikon-age", "/knowledge/chiba-station", "/knowledge/numazu",
  "/knowledge/bungotakada", "/knowledge/fujinomiya", "/knowledge/hokkaido", "/knowledge/obama", "/knowledge/miyama",
  "/knowledge/oogata", "/knowledge/shimanto", "/knowledge/ube", "/knowledge/akihabara", "/knowledge/kitasenju",
  "/knowledge/income-female-500", "/knowledge/income-male-400", "/knowledge/kanto", "/knowledge/mishima", "/knowledge/asahi-toyama",
  "/knowledge/inabe", "/knowledge/kurobe", "/knowledge/shiso",
  "/knowledge/iwate", "/knowledge/sendai", "/knowledge/ehime", "/knowledge/kanazawa", "/knowledge/himeji",
  "/knowledge/morioka", "/knowledge/kurume", "/knowledge/hakodate", "/knowledge/yonago", "/knowledge/dairi-konkatsu",
  "/knowledge/kousai-kikan", "/knowledge/income-male-1000", "/knowledge/income-male-600", "/knowledge/toshinosa", "/knowledge/mikon-danjohi",
  "/knowledge/kumagaya", "/knowledge/odawara", "/knowledge/kushiro", "/knowledge/nagaoka",
  "/knowledge/narita", "/knowledge/tachikawa", "/knowledge/kawagoe", "/knowledge/machida", "/knowledge/okazaki",
  "/knowledge/kisarazu", "/knowledge/iwata", "/knowledge/hirosaki", "/knowledge/tajimi", "/knowledge/higashihiroshima",
  "/knowledge/ishi", "/knowledge/kangoshi", "/knowledge/yakuzaishi", "/knowledge/freeter", "/knowledge/nyukai-nenrei",
  "/knowledge/keisatsu", "/knowledge/zeirishi", "/knowledge/kyouin", "/knowledge/hoikushi", "/knowledge/nouka",
  "/knowledge/souryo", "/knowledge/jieigyou", "/knowledge/koumuin", "/knowledge/income-male-300", "/knowledge/seikonryou-taikaigo",
  "/knowledge/kokusai-kekkon", "/knowledge/omiai-cancel", "/knowledge/kari-kousai-kakuritsu", "/knowledge/shougakukin", "/knowledge/tomobataraki",
  "/knowledge/kenkyuusha", "/knowledge/mukoyoushi", "/knowledge/shincho", "/knowledge/tenkin", "/knowledge/omiai-warikan",
  "/knowledge/shinkyuushi", "/knowledge/rigaku-ryouhoushi", "/knowledge/gakureki", "/knowledge/omiai-kekka", "/knowledge/kojinjouhou",
  "/knowledge/nobeoka", "/knowledge/izumisano", "/knowledge/fujieda", "/knowledge/ai-konkatsu-jichitai", "/knowledge/biyoushi",
  "/knowledge/konzen-kosho", "/knowledge/deai-nenrei", "/knowledge/koukaishi", "/knowledge/moukaru", "/knowledge/piano-koushi",
  "/knowledge/kari-kousai-shuryo", "/knowledge/omiai-temiyage", "/knowledge/omiai-shitsumon", "/knowledge/omiai-shashin-dansei", "/knowledge/30sai",
  "/knowledge/omiai-moshikomi", "/knowledge/youshi-dansei", "/knowledge/kekkon-fuan-dansei", "/knowledge/wedding-planner", "/knowledge/kari-kousai-kakunin",
  "/knowledge/konkatsu-shashin-josei", "/knowledge/konkatsu-tettai-dansei", "/knowledge/konkatsu-line-hindo", "/knowledge/kyabajou", "/knowledge/konkatsu-umakuikanai-josei",
  "/knowledge/shumi", "/knowledge/ibj-profile", "/knowledge/kekkonsoudanjo-toha", "/knowledge/shinken-kousai", "/knowledge/propose",
  "/review/naresome", "/knowledge/omotesando", "/knowledge/kansai", "/knowledge/saikon-50dai", "/knowledge/engineer",
  "/knowledge/community", "/knowledge/jiko-bunseki", "/knowledge/kousui", "/knowledge/futsuu-josei", "/knowledge/saikon-sagashikata",
  "/knowledge/batsuichi", "/knowledge/30s-deai", "/knowledge/omiai-50dai", "/knowledge/seikon-hadan", "/knowledge/yurakucho",
  "/knowledge/nakoudo-kyoukai", "/knowledge/dousei-nashi", "/knowledge/dousei-kekkon-chigai", "/knowledge/kakamigahara", "/knowledge/akashi",
  "/knowledge/shinken-dashin", "/knowledge/kawasaki", "/knowledge/yokosuka", "/knowledge/izumo", "/knowledge/hachioji",
  "/knowledge/kangoshi-dansei", "/knowledge/taikei-dansei", "/knowledge/onet-superior", "/knowledge/fukuoka-yasui", "/knowledge/nerima",
  "/knowledge/anjo", "/knowledge/toyokawa", "/knowledge/fujisawa", "/knowledge/hiratsuka", "/knowledge/sagamihara",
  "/knowledge/koshigaya", "/knowledge/takaoka", "/knowledge/katsushika", "/knowledge/20s-dansei", "/knowledge/keieisha",
  "/knowledge/handa", "/knowledge/ebina", "/knowledge/kashihara", "/knowledge/hirakata", "/knowledge/tokorozawa",
  "/knowledge/yamato", "/knowledge/koto", "/knowledge/matsudo", "/knowledge/higashiosaka", "/knowledge/kaikeishi",
  "/knowledge/20s-deai", "/knowledge/kita", "/knowledge/sumida", "/knowledge/bunkyo", "/knowledge/tsuchiura",
  "/knowledge/kuwana", "/knowledge/suzuka", "/knowledge/beppu", "/knowledge/roppongi", "/knowledge/ichikawa",
  "/knowledge/deai-tokyo", "/knowledge/chokin", "/knowledge/kekkon-sagi", "/knowledge/kenshui", "/knowledge/kure",
  "/knowledge/omiai-enkyori", "/knowledge/koujou", "/knowledge/itabashi", "/knowledge/urayasu", "/knowledge/chigasaki",
  "/knowledge/konkatsu-umakuikanai-dansei", "/knowledge/shikoku", "/knowledge/tondabayashi", "/knowledge/tama", "/knowledge/truck-driver",
  "/knowledge/heijitsu-yasumi", "/knowledge/kakemochi", "/knowledge/tohoku", "/knowledge/tokai", "/knowledge/hiseiki-40dai-josei",
  "/review/presia", "/knowledge/shinken-horyu", "/knowledge/kekkon-aseri-josei", "/knowledge/renai-shitakunai-dansei", "/knowledge/omiai-saimoushikomi",
  "/knowledge/ibj-kameiten", "/knowledge/ibj-counselor", "/knowledge/seikonritsu-40dai-josei", "/knowledge/single-mother-kekkon", "/knowledge/shinken-skinship",
  "/knowledge/income-male-800", "/knowledge/fukuoka-40dai", "/knowledge/nagoya-40dai", "/knowledge/wakamono-kekkon", "/review/bridal-oasis",
  "/knowledge/omiai-30dai", "/knowledge/saikon-30dai", "/knowledge/nagoya-30dai", "/knowledge/iryou-jujisha", "/knowledge/shiriai",
  "/knowledge/35sai-dansei", "/knowledge/fukuoka-20dai", "/compare/sunmarie-vs-ibj-members",
  "/knowledge/shika-ishi", "/knowledge/seikonryou", "/knowledge/kudanshita", "/review/yumi-bridal",
  "/knowledge/birumen", "/knowledge/nenmatsu-nenshi", "/knowledge/omiai-oya", "/review/ritomari",
  "/review/bridal-salon-jiyugaoka", "/review/bridal-bridge", "/knowledge/nenshu-tedori", "/knowledge/kinshi-jikou", "/knowledge/income-male-700",
  "/review/nagareyama-otakanomori", "/review/code-for-marriage", "/compare/cheap",
  "/review/niko-bridal", "/mens",
  "/area/tokyo", "/area/osaka", "/area/yokohama", "/area/nagoya", "/area/fukuoka",
  "/area/sapporo", "/area/sendai", "/area/kyoto", "/area/kobe", "/area/saitama", "/area/chiba",
  "/area/hiroshima", "/area/shizuoka",
  // 2027-01-01 tomomi-2 確認後に公開（1588369031281250384・施主 mi26rock 12/30「作成してください」）
  "/knowledge/omiai-basho-yokohama", "/knowledge/omiai-basho-ginza",
];

// 2026-12-22 12:00成長: ヒーローマリッジ（IBJ口コミ50件の再集計・公式の成婚インタビュー64本の活動データ集計・公式FAQの成立率・FAQ4問）
UPDATED["/review/hero-marriage"] = "2026-12-22";
for (const p of ["/review/rkon", "/review/inakakon", "/review/purekon"]) UPDATED[p] = "2026-12-23";
// 2026-12-28 0:00受け皿強化: ウェルスマ（入会資格を満18歳に訂正・年末年始・契約更新）、セブン（入会後の相談方法の訂正）
for (const p of ["/review/wellsma", "/review/seven", "/review/ibj-matching"]) UPDATED[p] = "2026-12-28";

// 2026-12-28 12:00成長: エン婚活（公式再開・不正アクセスの公表・申込み可能数）、ハッピーカムカム（公式再照合・年代別成婚率）、比較ネット（支援金1月分）、見直しの窓口（合同無料相談会）
for (const p of ["/review/en-konkatsu", "/review/happy-comecome", "/review/kekkon-hikaku-net", "/review/minaoshi-madoguchi"]) UPDATED[p] = "2026-12-28";
// 2026-12-28 12:00成長（再対策）: マーズカフェ（成婚STORY集計）、エクセレンス青山（入会条件・ドクターコース）
for (const p of ["/review/mars-cafe", "/review/excellence-aoyama"]) UPDATED[p] = "2026-12-28";
// 2026-12-28 12:00成長: エン婚活の公式再開を受け、保存版で引用していた規約・FAQ・コラムを公式で再確認
for (const p of ["/knowledge/kakemochi", "/knowledge/kinshi-jikou", "/knowledge/seikon-hadan"]) UPDATED[p] = "2026-12-28";
// 2026-12-29 12:00成長: スマリッジ（12/28 再開告知・最終報・公式値の再照合・キャンセル料）、サンマリエ（公式再確認・jm-h 29件・悪い口コミの傾向の出典を追加）
for (const p of ["/review/smartread", "/review/sunmarie"]) UPDATED[p] = "2026-12-29";
// 2026-12-29: スマリッジの再開告知（12/28）を受け、「停止中」の現在形の記載を是正
for (const p of [
  "/compare",
  "/knowledge/asahi-toyama",
  "/knowledge/birumen",
  "/knowledge/chiba-station",
  "/knowledge/chokin",
  "/knowledge/cost",
  "/knowledge/heijitsu-yasumi",
  "/knowledge/hiseiki-40dai-josei",
  "/knowledge/income-female-500",
  "/knowledge/income-male-300",
  "/knowledge/income-male-400",
  "/knowledge/iryou-jujisha",
  "/knowledge/kansai",
  "/knowledge/kanto",
  "/knowledge/kari-kousai-shuryo",
  "/knowledge/kekkon-aseri-josei",
  "/knowledge/kekkon-fuan-dansei",
  "/knowledge/kekkonsoudanjo-toha",
  "/knowledge/kichijoji",
  "/knowledge/kinshi-jikou",
  "/knowledge/kitasenju",
  "/knowledge/kojinjouhou",
  "/knowledge/konkatsu-tettai-dansei",
  "/knowledge/koujou",
  "/knowledge/kyabajou",
  "/knowledge/mishima",
  "/knowledge/nakano",
  "/knowledge/nenmatsu-nenshi",
  "/knowledge/nobeoka",
  "/knowledge/nyukai-nenrei",
  "/knowledge/omiai-cancel",
  "/knowledge/omiai-kekka",
  "/knowledge/omotesando",
  "/knowledge/onet-superior",
  "/knowledge/renmei",
  "/knowledge/seikon-hadan",
  "/knowledge/seikonryou",
  "/knowledge/suginami",
  "/knowledge/truck-driver",
  "/review/naresome",
]) UPDATED[p] = "2026-12-29";
// 12/29 第17回出生動向基本調査の値に更新（tomomi-2・mi26rock 12/28 承認）
for (const p of ["/knowledge/miai-renai", "/knowledge/kousai-kikan"]) UPDATED[p] = "2026-12-29";
for (const p of ["/knowledge/omiai-oya"]) UPDATED[p] = "2026-12-29";

// 2026-12-30 0:00受け皿強化: P!っと縁結び（違約金の内訳・入会審査・成婚事例6件）とベルロード（お見合いキャンセルの違約金・必要書類・退会時の条件）
for (const r of ["/review/pitto", "/review/bellroad"]) UPDATED[r] = "2026-12-30";
// 2026-12-30 朝③: 終了した催しの次回の募集を各公式で確認して反映
for (const r of ["/knowledge/ichinoseki", "/knowledge/fukui", "/knowledge/takasaki", "/knowledge/gunma", "/knowledge/yokkaichi", "/knowledge/tomakomai", "/knowledge/tochigi", "/knowledge/shiso", "/knowledge/izumo", "/knowledge/toyokawa", "/knowledge/anjo", "/knowledge/kanazawa", "/knowledge"]) UPDATED[r] = "2026-12-30";

// 2026-12-30 12:00成長: 中身を直したのに日付が古いままだったページを、最後に直した日（changes.jsonl）にそろえる
for (const r of ["/review/komochikon"]) UPDATED[r] = "2026-12-21";
for (const r of ["/knowledge/20s", "/knowledge/bunkyo", "/knowledge/dairi-konkatsu", "/knowledge/deaiba", "/knowledge/fujieda", "/knowledge/fujisawa", "/knowledge/fukuchiyama", "/knowledge/hachioji", "/knowledge/hakodate", "/knowledge/handa", "/knowledge/higashiosaka", "/knowledge/himeji", "/knowledge/hirakata", "/knowledge/hyogo-deai", "/knowledge/imari", "/knowledge/iwata", "/knowledge/izumisano", "/knowledge/jiyugaoka", "/knowledge/joetsu", "/knowledge/kakogawa", "/knowledge/kasai", "/knowledge/kashihara", "/knowledge/katsushika", "/knowledge/kawagoe", "/knowledge/kawasaki", "/knowledge/keieisha", "/knowledge/kisarazu", "/knowledge/kita", "/knowledge/koshigaya", "/knowledge/koto", "/knowledge/kurobe", "/knowledge/machida", "/knowledge/matsudo", "/knowledge/matsumoto", "/knowledge/miyama", "/knowledge/nagano", "/knowledge/nagasaki", "/knowledge/nakatsu", "/knowledge/narita", "/knowledge/nerima", "/knowledge/niigata", "/knowledge/nyuzen", "/knowledge/obama", "/knowledge/obihiro", "/knowledge/odawara", "/knowledge/oita", "/knowledge/okayama", "/knowledge/okinawa", "/knowledge/saga", "/knowledge/sagamihara", "/knowledge/sakura", "/knowledge/shiga", "/knowledge/shiojiri", "/knowledge/sumida", "/knowledge/takamatsu", "/knowledge/takaoka", "/knowledge/tokorozawa", "/knowledge/tsubame", "/knowledge/tsuchiura", "/knowledge/ueno", "/knowledge/yamanashi", "/knowledge/yamato", "/knowledge/yokosuka"]) UPDATED[r] = "2026-12-23";
for (const r of ["/knowledge/akita", "/knowledge/hiratsuka", "/knowledge/iwaki", "/knowledge/kagoshima", "/knowledge/kariya", "/knowledge/morioka", "/knowledge/tokushima", "/review/zwei"]) UPDATED[r] = "2026-12-24";
for (const r of ["/knowledge/iwate", "/knowledge/toyama", "/mens"]) UPDATED[r] = "2026-12-25";
for (const r of ["/knowledge/20s-deai", "/knowledge/gifu", "/knowledge/kurume", "/knowledge/omiai-saimoushikomi", "/knowledge/saikon", "/knowledge/suzuka"]) UPDATED[r] = "2026-12-26";
for (const r of ["/knowledge/income-male-1000", "/review/angel", "/review/celebkon", "/review/ensports", "/review/osakekon", "/review/otakon", "/review/partner-agent", "/review/petkon", "/review/photojoy", "/review/pochakon"]) UPDATED[r] = "2026-12-27";
for (const r of ["/compare/online"]) UPDATED[r] = "2026-12-28";

// 2026-12-30 サブエージェント（mi26rock 承認）: 口コミ3本の料金を公式で再確認し title を【2026年12月】に・フィオーレは title の年月のみ・岡崎/熊谷の終わった催しの title を受付中の内容に・福岡市の IBJ 加盟相談所を再集計（73件）・/knowledge/ の一覧カード
for (const r of ["/review/en-konkatsu", "/review/mars-cafe", "/review/excellence-aoyama", "/review/fiore", "/knowledge/okazaki", "/knowledge/kumagaya", "/knowledge/fukuoka-yasui", "/knowledge/fukuoka-20dai", "/knowledge/fukuoka-40dai", "/area/fukuoka", "/knowledge"]) UPDATED[r] = "2026-12-30";

// 2027-01-01 0:00受け皿強化③: 子持ち婚（お見合いの日程変更・キャンセルの条件、オンラインお見合い、会員数表示の更新）
UPDATED["/review/komochikon"] = "2027-01-01";
// 2027-01-01 朝③: ナレソメ予備校の料金改定、12/31 で終わった特典・申込み・申請期限の更新、大垣・加西の申込開始
for (const r of [
  "/review/naresome", "/review/minaoshi-madoguchi", "/review/kekkon-hikaku-net", "/review/smartread", "/review/seven",
  "/knowledge/omotesando", "/knowledge/izumisano", "/knowledge/sendai", "/knowledge/kagoshima", "/knowledge/izumo",
  "/knowledge/kasai", "/knowledge/ogaki", "/knowledge/shiga", "/knowledge/kashihara", "/knowledge/kumagaya", "/knowledge",
]) UPDATED[r] = "2027-01-01";
// 2027-01-01: お見合いの場所 横浜・銀座を公開（noindex を外した）
for (const r of ["/knowledge/omiai-basho-yokohama", "/knowledge/omiai-basho-ginza", "/area/yokohama", "/area/tokyo"]) UPDATED[r] = "2027-01-01";
// 2027-01-01 16:00挽回: 「何歳で出会う人が多い」への答え（最頻値・5歳階級）を title・h1・冒頭に
UPDATED["/knowledge/deai-nenrei"] = "2027-01-01";
// 2027-01-02 朝③: 鈴鹿（募集中8件に差し替え）・金沢（1/11 の催しの受付終了）・セブン（LINE特典が 1/1 付に更新・料金一致）・一宮（いち婚第2弾「応募は1月3日まで」。12:00 の lastmod-check で漏れを追加）
for (const r of ["/knowledge/suzuka", "/knowledge/kanazawa", "/review/seven", "/knowledge/ichinomiya"]) UPDATED[r] = "2027-01-02";
// 2027-01-02 施主承認8番: naco-do・エンジェル・サンマリエ・IBJメンバーズから口コミサイト（みん評）の点数・件数・内訳・集計を削除
for (const r of ["/review/naco-do", "/review/angel", "/review/sunmarie", "/review/ibj-members"]) UPDATED[r] = "2027-01-02";
// 2027-01-02 16:00挽回: 転勤族の独身率（転勤開始時の未婚割合・JILPT 図表3-2-19）
UPDATED["/knowledge/tenkin"] = "2027-01-02";
// 2027-01-03 0:00受け皿強化: R婚・田舎婚・ピュア婚（公式再照合・再婚の条件・提案地域の是正・無料会員の範囲）
for (const r of ["/review/rkon", "/review/inakakon", "/review/purekon"]) UPDATED[r] = "2027-01-03";

// 店舗ページと同じ DB_PREFS・同じ条件(口コミ3件以上)で列挙する。
// 以前は都道府県を9つ手書きしていたため、京都・宮城・広島・静岡の店舗ページが漏れていた。
function agencySlugs(): string[] {
  const slugs: string[] = [];
  for (const { pref } of DB_PREFS) {
    const db = loadAgencyDb(pref);
    if (!db) continue;
    for (const a of indexableAgencies(db)) if (a.slug) slugs.push(a.slug);
  }
  return slugs;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = STATIC_ROUTES.map((r) => ({
    url: `${BASE}${r}/`.replace(/\/\/$/, "/"),
    lastModified: UPDATED[r] ?? LASTMOD,
  }));
  const agencies = agencySlugs().map((s) => ({
    url: `${BASE}/agency/${encodeURIComponent(s)}/`,
    lastModified: AGENCY_UPDATED[s] ?? LASTMOD,
  }));
  return [...routes, ...agencies];
}

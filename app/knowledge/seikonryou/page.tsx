import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 結婚相談所の成功報酬（成婚料）を、当サイトのレビュー対象24社について集計したページ（2026-12-28 新設）。
// ・金額の集計は data/fees.ts の FEES（success・monthly・initial）からビルド時に計算する（金額を直書きしない）。
//   FEES の成婚料は 2026-12-28 に各社公式の料金ページで照合し、24社中23社が一致（食い違いなし）。
//   スマリッジのみ公式サイトが緊急メンテナンス表示（2026年11月19日 第一報）のため照合できず、FEES の値（最後に照合した 2026-11-15 の値）のまま。
// ・下の rows の「公式の成婚料」「成婚の定義」は 2026-12-28 に次の公式ページで当サイトが直接確認した内容の要約：
//   naco-do https://naco-do.com/price ・ https://naco-do.com/tos 第2条(5)・第15条（JavaScript描画のため headless で取得）
//   セブン https://seven-007.net/price/ 〈成婚について〉
//   Bridalチューリップ https://bridal-tulip.info/BasicPlan.htm 〈成婚料〉
//   エクセレンス青山 https://www.excellence-aoyama.jp/price.html （定義は /question.html にも記載なし）
//   ベルロード https://online.bell-road.com/sitsu/ （料金表 /plan/ は画像のため、よくあるご質問の「成婚料：80,000円」で照合）
//   流山おおたかの森 https://n-otakanomori.com/price/ 〈成婚料とは〉
//   マーズカフェ https://marzcafe.com/price/ ・ https://marzcafe.com/qa/
//   Code For Marriage https://cf-m.jp/price （公式の名称は「成婚費」。/faq ・ /terms に定義の記載なし）
//   P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/plan/ ・ https://pi-enmusubi.pipjapan.co.jp/faq
//   ウェルスマ https://www.wealsma.com/plan-2/ ・ https://www.wealsma.com/faq/ 〈成婚の定義はなんですか。〉
//   nikoブライダル https://www.niko-bridal.jp/plan ・ https://www.niko-bridal.jp/faq 〈成婚とはどういうことですか？〉
//   エン婚活エージェント https://en-konkatsu.com/price/ ・ https://en-konkatsu.com/faq/ Q58 ・ https://en-konkatsu.com/rule/ 第15条
//   ヒーローマリッジ https://heromarriage.jp/newplan/ ・ https://heromarriage.jp/faq/ 〈成婚退会費は、どんなときに支払いますか？〉
//   ムスベル https://www.musbell.co.jp/price/ ・ https://www.musbell.co.jp/faq/ 〈成婚の意味を教えてください。〉
//   ツヴァイ https://www.zwei.com/price/ 〈成婚料は必ずかかりますか？〉
//   オーネット https://onet.co.jp/service/entry/ ・ https://onet.co.jp/service/qa/ 〈成婚料はかかりますか？〉
//   サンマリエ https://www.sunmarie.co.jp/price/ ・ https://www.sunmarie.co.jp/qa/ 〈成婚の意味を教えてください。〉
//   東京フォリパートナー https://folli.jp/price/ ・ https://folli.jp/faq/ 〈成婚はどのような定義ですか？〉
//   IBJメンバーズ https://www.loungemembers.com/price ・ https://www.loungemembers.com/faq 〈「成婚」とは何ですか？〉〈成婚料とは何ですか？〉
//   パートナーエージェント https://www.p-a.jp/guide/course/ ・ https://www.p-a.jp/visitor/questions/ 〈成婚の意味を教えてください。〉
//   フィオーレ https://www.total-marriage.com/pricing/ ・ https://www.total-marriage.com/faq/ 〈「成婚」ってなんですか？〉
//   マリッジプロ https://prop-p.com/price/ 〈成婚料について〉
//   リングベル https://ringbell-marriage.com/price ・ https://ringbell-marriage.com/terms 第4条1項⑥
//   IBJ https://www.ibjapan.com/faq/ 〈成婚料は、どのタイミングでかかりますか？〉
// ・書き分け：退会後の結婚・違約金・報告義務は /knowledge/seikonryou-taikaigo/、料金全体（初期費用・月会費・総額）は /knowledge/cost/ に任せ、
//   本ページは成婚料の金額の分布・成婚料0円の社の月会費と1年総額・成婚の定義の早見に絞る。
// ・CSV と計算スクリプト：/tmp/kw1228n2-mu/seikonryou/seikonryou.csv ・ scripts/build_csv.py ・ scripts/breakeven.py

const CHECKED = "2026年12月28日";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";

function median(xs: number[]) {
  const s = [...xs].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

// 成婚料を1つの金額で公表している社（オーネット・フィオーレは相手やコースで0円／有料に分かれるため FEES で null）
const known = FEES.filter((f) => f.success !== null);
const zero = known.filter((f) => f.success === 0);
const paid = known.filter((f) => (f.success ?? 0) > 0);
const nullNames = FEES.filter((f) => f.success === null).map((f) => f.name);
const vals = known.map((f) => f.success as number);
const medianAll = median(vals);
const maxVal = Math.max(...vals);
const maxNames = known.filter((f) => f.success === maxVal).map((f) => f.name);
const minPaid = Math.min(...paid.map((f) => f.success as number));
const minPaidNames = paid.filter((f) => f.success === minPaid).map((f) => f.name);
const medianPaid = median(paid.map((f) => f.success as number));
const count220 = vals.filter((v) => v === 220000).length;

// 金額帯ごとの社数
const bands = [
  { label: "0円", test: (v: number) => v === 0 },
  { label: "1円〜99,999円", test: (v: number) => v > 0 && v < 100000 },
  { label: "100,000円〜199,999円", test: (v: number) => v >= 100000 && v < 200000 },
  { label: "200,000円〜249,999円", test: (v: number) => v >= 200000 && v < 250000 },
  { label: "250,000円以上", test: (v: number) => v >= 250000 },
].map((b) => {
  const hit = known.filter((f) => b.test(f.success as number));
  return { label: b.label, n: hit.length, names: hit.map((f) => `${f.name}（${yen(f.success as number)}）`).join("・") };
});

// 成婚料0円の社と、成婚料がかかる社の月会費・初期費用・1年総額（初期費用＋月会費×12＋成婚料）の中央値
const total = (slug: string) => oneYearTotal(slug) as number;
const groupStats = (g: typeof FEES) => ({
  n: g.length,
  monthly: median(g.map((f) => f.monthly as number)),
  initial: median(g.map((f) => f.initial as number)),
  oneYear: median(g.map((f) => total(f.slug))),
});
const zs = groupStats(zero);
const ps = groupStats(paid);
const zeroAboveMonthly = zero.filter((f) => (f.monthly as number) > ps.monthly).map((f) => f.name);
// 1年総額に占める成婚料の割合（成婚料がかかる社）
const shares = paid
  .map((f) => ({ name: f.name, slug: f.slug, share: Math.round(((f.success as number) / total(f.slug)) * 1000) / 10 }))
  .sort((a, b) => a.share - b.share);
const shareMedian = median(shares.map((s) => s.share));
// 中央値どうしで総額が並ぶ月数の試算：(成婚料ありの初期費用＋成婚料 − 0円の初期費用) ÷ (0円の月会費 − 成婚料ありの月会費)
const breakEven = (ps.initial + medianPaid - zs.initial) / (zs.monthly - ps.monthly);

type DefGroup = "交際継続の意向" | "結婚の意思の確認" | "婚約" | "プロポーズ" | "同等の成果も成婚とみなす" | "確認できず";

type Row = {
  slug: string;
  name: string;
  /** 2026-12-28 に公式で確認した成婚料（プラン別の内訳を含む） */
  fee: string;
  feeUrl: string;
  group: DefGroup;
  /** 成婚の定義の要約（公式の記載） */
  def: string;
  defUrl?: string;
  /** 交際期間が通算6ヶ月を経過した場合を成婚とみなす記載 */
  sixMonths?: boolean;
};

const rows: Row[] = [
  { slug: "en-konkatsu", name: "エン婚活エージェント", fee: "0円（お見合い料・成婚料は一切かからないと記載）", feeUrl: "https://en-konkatsu.com/faq/", group: "交際継続の意向", def: "会員同士が結婚を視野に入れて交際を継続していく意向を、当社が双方の会員から確認した場合に成婚（利用規約第15条）", defUrl: "https://en-konkatsu.com/rule/" },
  { slug: "naco-do", name: "naco-do（ナコード）", fee: "0円（2026年10月22日以降の成婚退会者に最大50,000円の成婚お祝い金）", feeUrl: "https://naco-do.com/price", group: "婚約", def: "本サービスを通じて知り合った相手方と婚約したことを、当社所定の方法で確認したこと（利用規約第2条(5)）", defUrl: "https://naco-do.com/tos" },
  { slug: "partner-agent", name: "パートナーエージェント", fee: "220,000円", feeUrl: "https://www.p-a.jp/guide/course/", group: "婚約", def: "真剣交際中のお二人が婚約されたこと", defUrl: "https://www.p-a.jp/visitor/questions/" },
  { slug: "pitto", name: "P!っと縁結び", fee: "220,000円（2プラン共通）", feeUrl: "https://pi-enmusubi.pipjapan.co.jp/plan/", group: "婚約", def: "「婚約」した状態。結婚の口約束、宿泊、宿泊を伴う旅行、婚前交渉、同棲、交際期間を延長し通算6ヶ月を経過した場合等も成婚の対象とみなす", defUrl: "https://pi-enmusubi.pipjapan.co.jp/faq", sixMonths: true },
  { slug: "seven", name: "セブン結婚相談所", fee: "50,000円", feeUrl: "https://seven-007.net/price/", group: "プロポーズ", def: "結婚の口約束・プロポーズが成立したら成婚", defUrl: "https://seven-007.net/price/" },
  { slug: "bellroad", name: "ベルロード縁結びサポート", fee: "80,000円（成婚時のみ）", feeUrl: "https://online.bell-road.com/sitsu/", group: "プロポーズ", def: "互いに結婚する意思を持つこと。基本的には男性がプロポーズを行い、女性がそれを受け入れれば成婚", defUrl: "https://online.bell-road.com/sitsu/" },
  { slug: "niko-bridal", name: "nikoブライダル", fee: "220,000円（niko婚活プラン）／198,000円（男性婚活プラン：30代40代男性限定）", feeUrl: "https://www.niko-bridal.jp/plan", group: "プロポーズ", def: "正式なプロポーズをした時（受けた時）、または親御様へご挨拶をした時点のどちらかが成立した時点", defUrl: "https://www.niko-bridal.jp/faq" },
  { slug: "hero-marriage", name: "ヒーローマリッジ", fee: "220,000円（公式の名称は「成婚退会費」・全プラン共通）", feeUrl: "https://heromarriage.jp/newplan/", group: "プロポーズ", def: "プロポーズ成功に至った場合の成果報酬。同社のサポート以外で成婚した場合は支払い不要", defUrl: "https://heromarriage.jp/faq/" },
  { slug: "sunmarie", name: "サンマリエ", fee: "220,000円（成功報酬として一律）", feeUrl: "https://www.sunmarie.co.jp/price/", group: "プロポーズ", def: "「交際成立=ご成婚」ではなく、プロポーズをしてお互いに結婚の意思が固まっている、もしくはそれに近しい状態", defUrl: "https://www.sunmarie.co.jp/qa/" },
  { slug: "fiore", name: "FIORE（フィオーレ）", fee: "フィオーレコース0円／リミテッドコース110,000円／スマートコース220,000円", feeUrl: "https://www.total-marriage.com/pricing/", group: "プロポーズ", def: "きちんとプロポーズをして結婚を約束したタイミング", defUrl: "https://www.total-marriage.com/faq/" },
  { slug: "ibj-members", name: "IBJメンバーズ", fee: "275,000円（成婚退会時に一律で必要）", feeUrl: "https://www.loungemembers.com/price", group: "プロポーズ", def: "きちんとプロポーズをして結婚を約束したお二人", defUrl: "https://www.loungemembers.com/faq" },
  { slug: "musbell", name: "ムスベル", fee: "330,000円", feeUrl: "https://www.musbell.co.jp/price/", group: "プロポーズ", def: "プロポーズをして結婚を約束したお二人", defUrl: "https://www.musbell.co.jp/faq/" },
  { slug: "wellsma", name: "ウェルスマ", fee: "109,800円（マイペース）／149,800円（サポート・プレミアム）", feeUrl: "https://www.wealsma.com/plan-2/", group: "同等の成果も成婚とみなす", def: "IBJ共通の定義。基本的にはプロポーズを経て成婚退会。結婚、婚約又はそれらと同等の成果（口約束・宿泊・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合など）を成婚とみなす", defUrl: "https://www.wealsma.com/faq/", sixMonths: true },
  { slug: "ringbell", name: "リングベル", fee: "109,800円（ベーシック）／220,000円（ハイブリッド・コミットメント）", feeUrl: "https://ringbell-marriage.com/price", group: "同等の成果も成婚とみなす", def: "結婚、婚約又はそれらと同等の成果（口約束・宿泊・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合など）を成婚とみなす（利用規約第4条1項⑥）", defUrl: "https://ringbell-marriage.com/terms", sixMonths: true },
  { slug: "bridal-tulip", name: "Bridalチューリップ", fee: "180,000円（3プラン共通）", feeUrl: "https://bridal-tulip.info/BasicPlan.htm", group: "同等の成果も成婚とみなす", def: "結婚がきまった際の費用で、「結婚の口約束」「宿泊を伴う旅行」「婚前交渉」「同棲」「交際期間が６ヶ月を経過した場合」を含む", defUrl: "https://bridal-tulip.info/BasicPlan.htm", sixMonths: true },
  { slug: "nagareyama-otakanomori", name: "流山おおたかの森の相談所", fee: "220,000円", feeUrl: "https://n-otakanomori.com/price/", group: "同等の成果も成婚とみなす", def: "結婚、婚約またはそれらと同等の成果（結婚の口約束・宿泊、宿泊を伴う旅行・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合）を成婚とみなす", defUrl: "https://n-otakanomori.com/price/", sixMonths: true },
  { slug: "folli-partner", name: "東京フォリパートナー", fee: "250,000円〜300,000円（5コース別）", feeUrl: "https://folli.jp/price/", group: "同等の成果も成婚とみなす", def: "婚前交渉、ご結婚の口約束・同居、同棲や宿泊旅行、交際期間が六か月間を過ぎた時点、退会後に過去に結婚相談所を通じてお見合いをした方と結婚した場合のいずれか", defUrl: "https://folli.jp/faq/", sixMonths: true },
  { slug: "zwei", name: "ツヴァイ", fee: "ご紹介プラン0円／IBJプラン220,000円（IBJSを通じて成婚した場合のみ）", feeUrl: "https://www.zwei.com/price/", group: "確認できず", def: "料金ページに成婚の定義の記載なし" },
  { slug: "onet", name: "オーネット", fee: "オーネット会員同士は0円／IBJ会員との成婚時・プレステージプランの「超親切お見合い」での成婚時は220,000円", feeUrl: "https://onet.co.jp/service/qa/", group: "確認できず", def: "料金ページ・よくある質問に成婚の定義の記載なし" },
  { slug: "excellence-aoyama", name: "エクセレンス青山", fee: "220,000円（すべてのコース）", feeUrl: "https://www.excellence-aoyama.jp/price.html", group: "確認できず", def: "料金ページ・よくある質問に成婚の定義の記載なし" },
  { slug: "mars-cafe", name: "マーズカフェ", fee: "220,000円（3コース共通）", feeUrl: "https://marzcafe.com/price/", group: "確認できず", def: "成婚の定義の記載なし。よくあるご質問に、成婚料は相談所内の出会いのみ発生すると記載" },
  { slug: "code-for-marriage", name: "Code For Marriage", fee: "220,000円（ライトU-30・スタンダード）／550,000円（フルサポート）。公式の名称は「成婚費」", feeUrl: "https://cf-m.jp/price", group: "確認できず", def: "料金ページ・よくある質問・利用規約に成婚の定義の記載なし" },
  { slug: "marriage-pro", name: "マリッジプロ", fee: "180,000円（U-28プラン）／220,000円（男性・女性・地方）／200,000円（パパママキッズ婚活）", feeUrl: "https://prop-p.com/price/", group: "確認できず", def: "成婚の定義の記載なし。結婚相談所以外の方との成婚時には成婚料は発生しないと記載" },
  { slug: "smartread", name: "スマリッジ", fee: "0円（IBJ online・コネクトシップ共通。2026年12月29日確認）", feeUrl: "https://s-marriage.jp/price/", group: "結婚の意思の確認", def: "コネクトシップは、交際中または真剣交際中の双方の会員が結婚の意志、または結婚に向けた意思を確認すること。IBJ onlineは、結婚に向けて歩み出す意思が一致した状態（2026年12月29日確認）", defUrl: "https://s-marriage.jp/question/clear/" },
];

const groupOrder: DefGroup[] = ["交際継続の意向", "結婚の意思の確認", "婚約", "プロポーズ", "同等の成果も成婚とみなす", "確認できず"];
const groupNote: Record<DefGroup, string> = {
  交際継続の意向: "婚約の前、結婚を視野に入れた交際を続ける意向を相談所が確認した段階で成婚",
  結婚の意思の確認: "交際中の双方が、結婚の意思（結婚に向けた意思を含む）を確認した段階で成婚",
  婚約: "婚約したことをもって成婚",
  プロポーズ: "プロポーズ（口約束を含む）や結婚の約束をもって成婚",
  同等の成果も成婚とみなす: "結婚・婚約に加え、口約束・宿泊・婚前交渉・同棲などを成婚とみなす",
  確認できず: "当サイトが確認した公式ページに成婚の定義の記載なし",
};
const groupCounts = groupOrder.map((g) => ({ g, names: rows.filter((r) => r.group === g).map((r) => r.name) }));
const sixNames = rows.filter((r) => r.sixMonths).map((r) => r.name);
const confirmedDefCount = rows.filter((r) => r.group !== "確認できず").length;
const totalCount = FEES.length;

export const metadata: Metadata = {
  title: `結婚相談所の成功報酬（成婚料）を${totalCount}社で比較｜0円は${zero.length}社・中央値${(medianAll / 10000).toLocaleString("ja-JP")}万円【2026年12月】`,
  description: `結婚相談所${totalCount}社の成功報酬（成婚料）を${CHECKED}に公式サイトで照合しました。金額を公表する${known.length}社の中央値は${yen(medianAll)}、最大は${yen(maxVal)}、0円は${zero.length}社です。成婚料0円の社の月会費・1年総額と、各社の成婚の定義も一覧にしています。`,
  alternates: { canonical: "/knowledge/seikonryou/" },
};

const faqs = [
  {
    q: "結婚相談所の成功報酬（成婚料）の相場はいくらですか？",
    a: `当サイトのレビュー対象${totalCount}社のうち、成婚料を1つの金額で公表している${known.length}社の中央値は${yen(medianAll)}で、${count220}社が${yen(220000)}でした（${CHECKED}に各社公式サイトで照合。複数のプランがある社は当サイトの料金データの基準プランの金額）。最大は${maxNames.join("・")}の${yen(maxVal)}、0円は${zero.length}社です。対象は当サイトが選んだ${totalCount}社で、結婚相談所全体の平均を示すものではありません。`,
  },
  {
    q: "成婚料0円の結婚相談所はどこですか？",
    a: `当サイトの料金データで成婚料が0円の社は、${zero.map((f) => f.name).join("・")}の${zero.length}社です。ツヴァイはご紹介プランが0円で、IBJプランはIBJSを通じて成婚した場合のみ成婚料がかかります。このほか、オーネットはオーネット会員同士の成婚が0円、フィオーレはフィオーレコースが0円です（いずれも${CHECKED}に公式サイトで確認）。スマリッジの成婚料0円は、2026年12月29日に公式サイトで確認しました。同社は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています。`,
  },
  {
    q: "成婚料0円の相談所のほうが総額は安くなりますか？",
    a: `当サイトの試算では、1年で成婚した場合の総額（初期費用＋月会費×12ヶ月＋成婚料）の中央値は、成婚料0円の${zs.n}社が${yen(zs.oneYear)}、成婚料がかかる${ps.n}社が${yen(ps.oneYear)}でした。一方で、月会費の中央値は成婚料0円の社のほうが高く（${yen(zs.monthly)}と${yen(ps.monthly)}）、活動期間が長くなるほど差は縮まります。お見合い料やオプション費用はこの試算に含めていないため、実際の総額は各社の無料相談で見積もりをご確認ください。`,
  },
  {
    q: "成婚料はどの時点で支払いますか？",
    a: "多くの社は成婚退会の手続きのときに支払うと案内しています。何をもって成婚とするかは社によって異なり、当サイトが確認した範囲では、プロポーズや婚約を成婚とする社のほか、結婚の口約束・宿泊・婚前交渉・同棲や、交際期間が通算6ヶ月を経過した場合を成婚とみなす社があります。エン婚活エージェントは成婚料が0円ですが、利用規約では、結婚を視野に入れて交際を継続する意向を双方から確認した段階を成婚としています。",
  },
  {
    q: "退会した後に、相談所で知り合った相手と結婚した場合も成婚料はかかりますか？",
    a: "契約の定めによって異なります。退会後の結婚の扱い、成婚を隠して退会した場合の違約金、報告義務については、当サイトの「結婚相談所を退会後に結婚した場合の成婚料」のページで、各社の利用規約や特定商取引法の表示をもとに整理しています。",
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
  headline: `結婚相談所の成功報酬（成婚料）｜${totalCount}社の金額の分布と成婚の定義`,
  description: `結婚相談所${totalCount}社の成功報酬（成婚料）を公式サイトで照合し、金額の分布、成婚料0円の社の月会費と1年総額、各社の成婚の定義を一覧にしています。`,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/seikonryou/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "成功報酬（成婚料）", item: "https://mu-su-bi-ba.com/knowledge/seikonryou/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75 text-xs leading-relaxed";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeSeikonryou() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "成功報酬（成婚料）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所の成功報酬（成婚料）｜{totalCount}社の金額の分布と成婚の定義
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（各社の成婚料と成婚の定義は同日に公式サイトで確認。集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />成婚料の中央値は{yen(medianAll)}、0円の社は{totalCount}社中{zero.length}社です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>成功報酬（成婚料）は、成婚して退会するときに相談所へ支払う費用です。当サイトのレビュー対象{totalCount}社のうち、<strong>成婚料を1つの金額で公表している{known.length}社の中央値は{yen(medianAll)}</strong>で、{count220}社が{yen(220000)}でした。最大は{maxNames.join("・")}の{yen(maxVal)}です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚料0円は{zero.length}社</strong>（{zero.map((f) => f.name).join("・")}）です。オーネット・フィオーレは相手やコースによって0円と有料に分かれます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>成婚料0円の社は<strong>月会費の中央値が{yen(zs.monthly)}で、成婚料がかかる社（{yen(ps.monthly)}）より高い</strong>一方、1年で成婚した場合の総額の中央値は{yen(zs.oneYear)}で、成婚料がかかる社の{yen(ps.oneYear)}を下回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>何をもって成婚とするかは社によって異なります</strong>。定義を確認できた{confirmedDefCount}社のうち、プロポーズを基準とする社が{groupCounts.find((x) => x.g === "プロポーズ")?.names.length}社、交際期間が通算6ヶ月を経過した場合を成婚とみなす記載がある社が{sixNames.length}社でした。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※金額はいずれも各社公式サイトの掲載値（税込）です。対象は当サイトがレビューしている{totalCount}社で、結婚相談所全体の平均ではありません。料金は改定されることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成功報酬（成婚料）とは</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              成婚料は、相談所での活動を通じて結婚相手が決まり、成婚退会するときに支払う費用です。成婚しなかった場合はかからないため、「成功報酬」「成果報酬」とも呼ばれます。公式の名称は社によって異なり、ヒーローマリッジは「成婚退会費」、Code For Marriage は「成婚費」と表記しています。
            </p>
            <p>
              IBJ（日本結婚相談所連盟）の公式サイトのよくある質問では、成婚料が発生する場合として、婚前交渉、結婚の口約束・同居・同棲（宿泊を伴う旅行を含む）、交際期間が6ヶ月を経過した場合、退会後に過去に結婚相談所を通じてお見合いした方と結婚した場合の4つを挙げています。ただし、実際の条件と金額は各相談所の契約によって決まります。退会後の結婚の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className="text-[#A08447] underline">退会後に結婚した場合の成婚料</Link>で詳しく整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」〈成婚料は、どのタイミングでかかりますか？〉</a>、各社の料金ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">{totalCount}社の成婚料の分布（{CHECKED}照合）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの料金データ（<Link href="/compare/" className="text-[#A08447] underline">料金比較</Link>と同じ値）から成婚料だけを取り出し、{CHECKED}に各社の公式料金ページと照合したうえで金額帯ごとに数えました。分母は、成婚料を1つの金額で公表している{known.length}社です（{nullNames.join("・")}は相手やコースによって0円と有料に分かれるため除いています）。複数のプランがある社は、当サイトの料金データと同じく基準となるプラン（範囲の場合は下限）の金額で数えています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>成婚料（税込）</th><th className={th}>社数</th><th className={th}>該当する社</th></tr></thead>
                <tbody>
                  {bands.map((b) => (
                    <tr key={b.label} className="border-t border-[#E5DCCF] align-top">
                      <td className={`${td} whitespace-nowrap`}>{b.label}</td>
                      <td className={`${td} whitespace-nowrap`}>{b.n}社</td>
                      <td className={td}>{b.n > 0 ? b.names : "なし"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              {known.length}社の中央値は{yen(medianAll)}、成婚料がかかる{paid.length}社に限っても中央値は{yen(medianPaid)}です。{yen(220000)}の社が{count220}社と最も多く、成婚料がかかる社の最低額は{minPaidNames.join("・")}の{yen(minPaid)}、最大は{maxNames.join("・")}の{yen(maxVal)}でした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：各社公式の料金ページ（下の一覧の「公式の成婚料」の列、{CHECKED}確認）。集計は当サイトによるもの。スマリッジは2026年12月29日に確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">{totalCount}社の成婚料と成婚の定義の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              各社の公式サイトで{CHECKED}に確認した成婚料（プラン別の金額を含む）と、成婚の定義を並べました。定義の列は当サイトによる要約で、かぎ括弧内は公式の表記です。<strong>記載が見つからなかった社は「確認できず」と表示</strong>しています。これは定めがないという意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={`${th} min-w-[150px]`}>相談所</th>
                    <th className={th}>公式の成婚料（税込）</th>
                    <th className={`${th} min-w-[110px]`}>成婚の基準</th>
                    <th className={th}>成婚の定義（公式の記載の要約）</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className="px-4 py-3 font-medium whitespace-nowrap"><Link href={`/review/${r.slug}/`} className="text-[#A08447] underline">{r.name}</Link></td>
                      <td className={td}><a href={r.feeUrl} {...ext}>{r.fee}</a></td>
                      <td className={td}>{r.group}</td>
                      <td className={td}>{r.defUrl ? <a href={r.defUrl} {...ext}>{r.def}</a> : r.def}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：各社の公式サイト（料金ページ・よくある質問・利用規約。リンク先は表に記載、いずれも{CHECKED}確認）。naco-do の成婚お祝い金は利用規約第15条で、成婚の感想の提供などを条件とする謝礼金と定められています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚料0円の{zero.length}社と、月会費・1年総額の関係</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              成婚料0円の{zs.n}社と、成婚料がかかる{ps.n}社に分けて、当サイトの料金データから月会費・初期費用・1年で成婚した場合の総額（初期費用＋月会費×12ヶ月＋成婚料）の中央値を計算しました。お見合い料・交際成立時の費用・オプション費用は含めていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[160px]`}>区分</th><th className={th}>月会費の中央値</th><th className={th}>初期費用の中央値</th><th className={th}>1年総額の中央値</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚料0円（{zs.n}社）</td><td className={td}>{yen(zs.monthly)}</td><td className={td}>{yen(zs.initial)}</td><td className={td}>{yen(zs.oneYear)}</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚料あり（{ps.n}社）</td><td className={td}>{yen(ps.monthly)}</td><td className={td}>{yen(ps.initial)}</td><td className={td}>{yen(ps.oneYear)}</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[160px]`}>成婚料0円の社</th><th className={th}>月会費</th><th className={th}>初期費用</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {zero.map((f) => (
                    <tr key={f.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className="px-4 py-3 font-medium whitespace-nowrap"><Link href={`/review/${f.slug}/`} className="text-[#A08447] underline">{f.name}</Link></td>
                      <td className={td}>{yen(f.monthly as number)}</td>
                      <td className={td}>{yen(f.initial as number)}</td>
                      <td className={td}>{yen(total(f.slug))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚料0円の{zs.n}社のうち、{zeroAboveMonthly.join("・")}の{zeroAboveMonthly.length}社は、月会費が成婚料ありの社の中央値（{yen(ps.monthly)}）を上回っています。成婚料がない分、毎月の費用が高めに設定されている傾向が見られます。それでも1年で成婚した場合は、成婚料がかからない分だけ総額は低くなりました。
            </p>
            <p>
              当サイトの試算として、両区分の中央値（初期費用・月会費・成婚料{yen(medianPaid)}）で総額が並ぶ時期を計算すると、活動開始から約{Math.round(breakEven)}ヶ月目でした。計算式は（成婚料ありの初期費用＋成婚料 − 成婚料0円の初期費用）÷（成婚料0円の月会費 − 成婚料ありの月会費）です。中央値どうしの比較のため個々の社にはあてはまらず、目安としてご覧ください。
            </p>
            <p>
              なお、成婚料0円は「成婚時の費用が0円」という意味で、総額が低いとは限りません。フィオーレのフィオーレコースは成婚料0円ですが、入会時の支払いが320,100円（税込）〜と案内されています（{CHECKED}に<a href="https://www.total-marriage.com/faq/" {...ext}>公式のよくある質問</a>で確認。同社の料金ページには、2026年12月29日〜2027年1月4日の無料相談予約と1月31日までの入会を条件とするキャンペーン価格256,080円も掲載・2026年12月29日確認）。1年総額の比較は<Link href="/compare/cheap/" className="text-[#A08447] underline">安い結婚相談所の1年総額比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：当サイトの料金データ（各社公式の料金ページで{CHECKED}に照合。スマリッジのみ2026年12月29日確認）。中央値と月数は当サイトの計算です。スマリッジは2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に再開を告知しています（<a href="https://s-marriage.jp/notice/01/" {...ext}>公式サイトのお知らせ</a>・12月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">1年総額に占める成婚料の割合（中央値{shareMedian}%）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>成婚料がかかる{ps.n}社について、1年で成婚した場合の総額に占める成婚料の割合を計算しました（成婚料 ÷ 1年総額。小数第2位を四捨五入）。中央値は{shareMedian}%で、{ps.n}社中{shares.filter((x) => x.share >= 40).length}社では成婚料が総額の4割以上を占めています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[160px]`}>相談所</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>成婚料の割合</th></tr></thead>
                <tbody>
                  {shares.map((s) => (
                    <tr key={s.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className="px-4 py-3 font-medium whitespace-nowrap"><Link href={`/review/${s.slug}/`} className="text-[#A08447] underline">{s.name}</Link></td>
                      <td className={td}>{yen(FEES.find((f) => f.slug === s.slug)?.success as number)}</td>
                      <td className={td}>{yen(total(s.slug))}</td>
                      <td className={td}>{s.share}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：当サイトの料金データ（{CHECKED}照合）から計算。複数のプランがある社は基準プランの金額です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚の基準の内訳</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>上の一覧の「成婚の基準」を、当サイトで5つに分けて数えました（分母は{totalCount}社）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>成婚の基準</th><th className={th}>内容</th><th className={th}>社数</th><th className={th}>該当する社</th></tr></thead>
                <tbody>
                  {groupCounts.map((x) => (
                    <tr key={x.g} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{x.g}</td>
                      <td className={td}>{groupNote[x.g]}</td>
                      <td className={`${td} whitespace-nowrap`}>{x.names.length}社</td>
                      <td className={td}>{x.names.join("・")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              交際期間が通算6ヶ月を経過した場合を成婚とみなす記載は{sixNames.length}社（{sixNames.join("・")}）にありました。こうした社では、プロポーズの前でも成婚料の対象となる場合があります。交際期間の一般的な長さは<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間の平均</Link>、成婚に至るまでの段階は<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>で整理しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚料について入会前に確認する3項目</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>金額とプランごとの違い</strong>：同じ社でもプランによって成婚料が異なる場合があります（例：リングベルは109,800円と220,000円、Code For Marriage は220,000円と550,000円）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>成婚の基準</strong>：プロポーズ・婚約のどちらで成婚とするか、口約束・宿泊・交際期間などを成婚とみなす定めがあるかを確認します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>成婚料の対象となる相手</strong>：ツヴァイ・オーネットのように自社会員同士は0円で連盟の他社会員との成婚だけ有料の社や、マーズカフェ・マリッジプロ・ヒーローマリッジのように相談所外での成婚は対象外と記載している社があります。</span></li>
          </ol>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mt-4">
            成婚退会後に破談した場合の扱いは<Link href="/knowledge/seikon-hadan/" className="text-[#A08447] underline">成婚退会後に破談した場合の成婚料</Link>、中途解約の際に請求できる金額の上限は<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">解約・返金のルール</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>・ツヴァイ・オーネット・エクセレンス青山・マーズカフェ・Code For Marriage・マリッジプロの成婚の定義：当サイトが確認した料金ページ・よくある質問・利用規約に記載を確認できませんでした。契約書面に定めがある可能性があります。</li>
            <li>・結婚相談所全体の成婚料の平均：業界全体を対象とした公的な統計は、当サイトでは確認できませんでした。本ページの数値は当サイトがレビューしている{totalCount}社の集計です。</li>
            <li>・各社で成婚料を実際に支払った人の割合や平均活動期間別の総額：公表されていないため掲載していません。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後に結婚した場合の成婚料</Link>
            <Link href="/knowledge/seikon-hadan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">成婚退会後に破談した場合の成婚料</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/compare/cheap/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">1年総額で比較する安い結婚相談所</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/seikon-ritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の成婚率</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">解約・返金のルール</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">{totalCount}社の料金比較</Link>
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

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・各社の成婚料・成婚の定義：各社公式サイト（料金ページ・よくある質問・利用規約）。確認したページは表にリンクを記載（{CHECKED}確認）</li>
            <li>・成婚料が発生する場合（4項目）：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>（{CHECKED}確認）</li>
            <li>・金額の分布・中央値・1年総額・成婚料の割合・総額が並ぶ月数：当サイトの料金データ（各社公式の料金ページで{CHECKED}に照合した値。スマリッジのみ2026年12月29日確認）から当サイトが計算</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

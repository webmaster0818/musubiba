/*
 * シュタインズ株式会社が運営する専門婚活サービス4ブランド（子持ち婚・R婚・田舎婚・ピュア婚）の共通情報（2026-12-03 新設）。
 *
 * 4ブランドは同じ運営会社・同じシステム（kon.network）で運営されており、料金・利用規約・特定商取引法に基づく表示・
 * トップページの「活動会員数」表示が共通である（2026-12-03 に4サイトの /traninfo・/question・/price・/success・/userpolicy・トップを取得して突き合わせ）。
 * 値はすべて公式サイトの記載どおりで、当サイトが計算したのは「1ヶ月あたり」と「12ヶ月続けた場合」の金額のみ。
 * 4ブランドとも data/fees.ts（24社の料金比較）には入れていない（初期費用・成婚料のない月額制で、比較の前提が異なるため）。
 */

export const KON_CHECKED = "2026年12月3日";

export const KON_OPERATOR = {
  name: "シュタインズ株式会社",
  address: "〒150-0021 東京都渋谷区恵比寿西2-9-8 大澤ビル2F",
  tel: "03-6455-1417",
  representative: "代表取締役社長 小山大貴",
  founded: "2015年4月1日",
  capital: "300万円",
  employees: "15名（インターン及び個人事業主を含む）",
  business: "ゲームアプリ事業・婚活サービス事業",
  url: "https://steins.co.jp/",
};

/** 有料会員プラン（税込・自動更新）。公式「特定商取引法に基づく表示」「よくあるご質問」の記載 */
export const KON_PLANS = [
  { name: "1ヶ月プラン", price: 21780, months: 1 },
  { name: "3ヶ月プラン", price: 54780, months: 3 },
  { name: "6ヶ月プラン", price: 98780, months: 6 },
] as const;

/** 4サイトのトップに同じ値で表示されていた「今月の実績」（2026-12-03 確認） */
export const KON_MONTHLY_STAT = { activeMembers: 118792, matchings: 3306 };

/** 2026-12-14 に追加した5ブランドのトップに表示されていた「今月の実績」（既存4ブランドを含む9サイトとも同じ値）。2026-12-16 に118,824人・3,149組から118,820人・3,249組へ、2026-12-27 12時台に9サイトのトップを再取得し118,867人・3,775組へ更新（マッチング件数は12/20〜21の3,804組から減っており、累計ではない） */
export const KON_MONTHLY_STAT_1214 = { activeMembers: 118867, matchings: 3775 };

/** 2026-12-14 追加5ブランドの確認日（2026-12-16 に5サイトの料金・特商法表示・よくあるご質問・利用規約を再照合し一致） */
export const KON_CHECKED_1214 = "2026年12月16日";

export type KonBrand = "komochikon" | "rkon" | "inakakon" | "purekon" | "osakekon" | "petkon" | "celebkon" | "otakon" | "pochakon";

export const KON_BRANDS: Record<
  KonBrand,
  {
    name: string;
    site: string;
    path: string;
    target: string;
    eligibility: string;
    /** 確認日（未指定は KON_CHECKED） */
    checked?: string;
    /** トップの「今月の実績」を個別に取り直した場合の値（未指定は共通の KON_MONTHLY_STAT） */
    stat?: { activeMembers: number; matchings: number };
    /** よくあるご質問の支払方法の記載（未指定は「クレジットカード」） */
    faqPayment?: string;
  }
> = {
  komochikon: {
    name: "子持ち婚",
    site: "https://komochikon.jp/",
    path: "/review/komochikon/",
    target: "子持ち・子連れの男女（シングルマザー・シングルファザー・離婚歴のある方など）",
    eligibility: "離婚/未婚問わず。1人で子供を育てていること。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
    // 2027-01-01 に子持ち婚の /traninfo・/question・/member・/userpolicy・トップと steins.co.jp を再照合（料金・規約・会社情報は一致）。会員数表示は R婚・田舎婚・ピュア婚のトップも同じ値
    checked: "2027年1月1日",
    stat: { activeMembers: 118854, matchings: 3772 },
  },
  rkon: {
    name: "R婚",
    site: "https://rkon.jp/",
    path: "/review/rkon/",
    target: "中高年の男女",
    // 2027-01-03 に R婚・田舎婚・ピュア婚の /traninfo・/question・/member・/success・/service・/userpolicy・トップと steins.co.jp を再照合（料金・規約・会社情報は一致）。会員数表示は子持ち婚のトップも同じ値
    checked: "2027年1月3日",
    stat: { activeMembers: 118867, matchings: 3614 },
    eligibility: "男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
  inakakon: {
    name: "田舎婚",
    site: "https://inakakon.jp/",
    path: "/review/inakakon/",
    target: "地方（田舎）に住む男性と、地方（田舎）への移住を希望する女性",
    checked: "2027年1月3日",
    stat: { activeMembers: 118867, matchings: 3614 },
    eligibility: "田舎（地方）在住、もしくは地方（田舎）への移住を希望していること。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
  purekon: {
    name: "ピュア婚",
    site: "https://purekon.jp/",
    path: "/review/purekon/",
    target: "恋愛経験が少ない男女",
    checked: "2027年1月3日",
    stat: { activeMembers: 118867, matchings: 3614 },
    eligibility: "恋愛経験が少ないこと。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
  },
  // 2026-12-14 追加（5サイトの /traninfo・/price・/question・/userpolicy・トップを取得し、子持ち婚と突き合わせて料金・規約・特商法表示が共通であることを確認）
  osakekon: {
    name: "お酒婚",
    site: "https://osakekon.jp/",
    path: "/review/osakekon/",
    target: "お酒が好きな男女",
    eligibility: "お酒が好きなこと。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
    checked: "2026年12月16日",
  },
  petkon: {
    name: "ペット婚",
    site: "https://petkon.jp/",
    path: "/review/petkon/",
    target: "動物好き・ペット好きの男女",
    eligibility: "動物が好きで、ペットとの生活を希望していること。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
    checked: "2026年12月27日",
  },
  celebkon: {
    name: "セレブ婚",
    site: "https://celebkon.jp/",
    path: "/review/celebkon/",
    target: "年収1,000万円以上の男性と、その男性との結婚を希望する女性",
    eligibility: "男性は法的に婚姻が可能な独身状態の方かつ高収入（最低基準：年収1,000万円程度）な方。女性は法的に婚姻が可能な独身状態の方です。",
    checked: "2026年12月27日",
  },
  otakon: {
    name: "ヲタ婚",
    site: "https://otakon.jp/",
    path: "/review/otakon/",
    target: "アニメ・マンガ・ゲームが好きな男女",
    eligibility: "アニメ・マンガ・ゲームが好きなこと。そして男性は法的に婚姻が可能な独身状態の方かつ定職に就いている方。女性は法的に婚姻が可能な独身状態の方です。",
    checked: "2026年12月27日",
    faqPayment: "原則クレジットカード（カードをお持ちでない方は銀行振込で対応）",
  },
  pochakon: {
    name: "ぽちゃ婚",
    site: "https://pochakon.jp/",
    path: "/review/pochakon/",
    target: "ぽっちゃり体型の女性と、ぽっちゃり女性が好きな男性",
    eligibility: "男性は法的に婚姻が可能な独身状態の方かつ定職に就いており、ぽっちゃり女性が好きな方。女性は法的に婚姻が可能な状態である事でぽっちゃり体型の独身の方です。",
    checked: "2026年12月27日",
    faqPayment: "原則クレジットカード（カードをお持ちでない方は銀行振込で対応）",
  },
};

/** 新しく追加した5ブランド（2026-12-14） */
export const KON_NEW_1214: KonBrand[] = ["osakekon", "petkon", "celebkon", "otakon", "pochakon"];

export const konUrl = (brand: KonBrand, page: "" | "price" | "traninfo" | "question" | "member" | "service" | "success" | "userpolicy") =>
  `${KON_BRANDS[brand].site}${page}`;

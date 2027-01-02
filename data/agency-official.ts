/*
 * /agency/ 店舗ページの「公式情報」欄のデータ（2026-10-30 新設・施主承認「公式情報出してください」）。
 *
 * キーは店舗ページの slug（data-agencies-*.json の slug と同じ）。ここに無い店舗には欄を出さない。
 * 値は各店舗の公式サイトに記載されている内容だけを、表記（税込/税抜・時刻の書き方）を変えずに転記する。
 * 公式サイトで確認できなかった項目は書かない（項目ごと省く。「非公表」とも書かない）。
 * 公式サイト内で記載が食い違う項目も、どちらが正しいか判断できないため書かない。
 * checkedAt は公式サイトで確認した日（"YYYY-MM-DD"）。再確認したらここを更新する。
 */

import { jpDate } from "./fees";

/** 公式サイトの記載と、その記載があるページのURL */
export type Sourced = { value: string; sourceUrl: string };

export type OfficialFeeRow = { label: string; value: string };
export type OfficialPlan = { name: string; rows: OfficialFeeRow[] };

export type AgencyOfficial = {
  checkedAt: string;
  /** 料金表。taxNote は公式の税表記をそのまま書く */
  fees?: { plans: OfficialPlan[]; taxNote: string; sourceUrl: string };
  federation?: Sourced;
  /** label は公式の項目名（「営業時間」「受付時間」など）。省略時は「営業時間」 */
  hours?: Sourced & { label?: string };
  holiday?: Sourced;
  /** 公式サイトでの店舗の案内（業態が名称から読み取りにくい場合、公式の店舗名・最寄り駅が掲載名と異なる場合など） */
  note?: Sourced;
};

// とら婚の料金は全店共通の料金ページ（https://toracon.jp/plans/）。女性専用店舗「池袋オフィス」専用の
// 「池袋ベーシックプラン」は池袋オフィスだけに足す。期限付きの店舗限定キャンペーン・割引は載せない。
const TORACON_FEES = {
  sourceUrl: "https://toracon.jp/plans/",
  taxNote: "価格はすべて税込です（公式サイトの表記）。",
  plans: [
    {
      name: "とら女子プラン（女性限定）",
      rows: [
        { label: "入会初期費用", value: "149,800円（登録料39,800円・活動初期費64,000円・活動サポート費46,000円）" },
        { label: "月会費", value: "15,800円" },
        { label: "お見合い料", value: "無料" },
        { label: "成婚料", value: "220,000円" },
      ],
    },
    {
      name: "ベーシックプラン",
      rows: [
        { label: "入会初期費用", value: "193,800円（登録料39,800円・活動初期費64,000円・活動サポート費90,000円）" },
        { label: "月会費", value: "19,800円" },
        { label: "お見合い料", value: "無料" },
        { label: "成婚料", value: "220,000円" },
      ],
    },
    {
      name: "ベーシック＋プラン",
      rows: [
        { label: "入会初期費用", value: "245,800円（登録料39,800円・活動初期費64,000円・活動サポート費120,000円・特典費22,000円）" },
        { label: "月会費", value: "22,800円" },
        { label: "お見合い料", value: "無料" },
        { label: "成婚料", value: "220,000円" },
      ],
    },
  ],
};

const TORACON_FEDERATION = { value: "IBJ（日本結婚相談所連盟）加盟", sourceUrl: "https://toracon.jp/" };

export const AGENCY_OFFICIAL: Record<string, AgencyOfficial> = {
  // 仙台市太白区。料金ページのフッターに「TEL：022-797-2877（代表） 10:00〜20:00 定休日:水曜日」
  // 「マリッジサンライズはIBJ正規加盟店の結婚相談所です。」の記載。料金表はHTMLコメントで非表示のコース（20代限定・先着10名）を除く。
  "仙台結婚相談所マリッジサンライズ-ddff": {
    checkedAt: "2026-10-30",
    fees: {
      sourceUrl: "https://marriage-sunrise.com/price",
      taxNote: "すべて税込価格です（公式サイトの表記）。",
      plans: [
        {
          name: "お見合いコース",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録料", value: "33,000円" },
            { label: "初期指導料", value: "11,000円" },
            { label: "月会費", value: "8,800円" },
            { label: "お見合い料", value: "3,300円（お見合い成立1回につき）" },
            { label: "成婚料", value: "330,000円" },
          ],
        },
        {
          name: "婚活フルサポートコース",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録料", value: "33,000円" },
            { label: "初期指導料", value: "22,000円" },
            { label: "婚活スタートダッシュサポート費", value: "88,000円" },
            { label: "月会費", value: "14,300円" },
            { label: "お見合い料", value: "0円" },
            { label: "成婚料", value: "220,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ（日本結婚相談所連盟）正規加盟店", sourceUrl: "https://marriage-sunrise.com/price" },
    hours: { value: "10:00〜20:00", sourceUrl: "https://marriage-sunrise.com/price" },
    holiday: { value: "水曜日", sourceUrl: "https://marriage-sunrise.com/price" },
  },

  // 料金はとら婚全店共通の料金ページ。女性限定店舗「池袋オフィス」専用プランは福岡では対象外のため除く。
  // 加盟はトップページ「加盟する日本最大級の結婚相談所ネットワーク(IBJ)」。営業日はアクセスページの福岡オフィス欄。
  "とら婚-福岡オフィス-オタクに寄り添う結婚相談所-オタク婚活なら-fea0": {
    checkedAt: "2026-10-30",
    fees: TORACON_FEES,
    federation: TORACON_FEDERATION,
    hours: { label: "営業日", value: "全日11:00～19:00（予約制）", sourceUrl: "https://toracon.jp/access/" },
    holiday: { value: "火曜日、水曜日", sourceUrl: "https://toracon.jp/access/" },
  },

  // 2026-11-02 追加（施主判断「A 出す」10/30）。料金・加盟は福岡オフィスと同じ全店共通ページ、営業日はアクセスページの各オフィス欄（11/2確認）。
  // 横浜オフィスは営業日欄に定休日・年中無休の記載がないため holiday を書かない。
  "とら婚-横浜オフィス-オタクに寄り添う結婚相談所-オタク婚活なら-a827": {
    checkedAt: "2026-11-02",
    fees: TORACON_FEES,
    federation: TORACON_FEDERATION,
    hours: { label: "営業日", value: "【平日】12:00～20:00【土日祝】11:00～19:00【予約制】", sourceUrl: "https://toracon.jp/access/" },
  },
  "とら婚-大阪オフィス-212e": {
    checkedAt: "2026-11-02",
    fees: TORACON_FEES,
    federation: TORACON_FEDERATION,
    hours: { label: "営業日", value: "【平日】12:00～20:00【土日祝】11:00～19:00【予約制】（毎週水曜日・木曜日・日曜日は大阪オフィス出張所 in 梅田を開催）", sourceUrl: "https://toracon.jp/access/" },
    holiday: { value: "年中無休", sourceUrl: "https://toracon.jp/access/" },
  },
  "オタクに寄り添う結婚相談所-とら婚-名古屋オフィス-b0cf": {
    checkedAt: "2026-11-02",
    fees: TORACON_FEES,
    federation: TORACON_FEDERATION,
    hours: { label: "営業日", value: "【平日】12:00～20:00【土日祝】11:00～19:00【予約制】", sourceUrl: "https://toracon.jp/access/" },
    holiday: { value: "年中無休", sourceUrl: "https://toracon.jp/access/" },
  },
  "とら婚-池袋オフィス-オタクに寄り添う結婚相談所-オタク婚活なら-7c58": {
    checkedAt: "2026-11-02",
    note: { value: "公式サイトでは「池袋オフィス（女性専用）」と案内されています。", sourceUrl: "https://toracon.jp/access/" },
    fees: {
      ...TORACON_FEES,
      plans: [
        ...TORACON_FEES.plans,
        {
          name: "池袋ベーシックプラン（女性限定店舗「池袋オフィス」専用）",
          rows: [
            { label: "入会初期費用", value: "208,800円（登録料39,800円・活動初期費64,000円・活動サポート費72,000円・特典費33,000円）" },
            { label: "月会費", value: "19,800円" },
            { label: "お見合い料", value: "無料" },
            { label: "成婚料", value: "220,000円" },
          ],
        },
      ],
    },
    federation: TORACON_FEDERATION,
    hours: { label: "営業日", value: "【平日】10:00～18:00【土日祝】10:00～18:00【予約制】", sourceUrl: "https://toracon.jp/access/" },
    holiday: { value: "年中無休", sourceUrl: "https://toracon.jp/access/" },
  },

  // 料金はコース/ご入会手続きページ。加盟はトップページ「IBJの正規加盟店です」。
  // 営業時間は公式内で 10:00～20:00（ヘッダー・料金ページ）と 10:00～21:00（トップのアクセス欄）が食い違うため掲載しない。
  "マリアージュサロン-ブーゼ-6129": {
    checkedAt: "2026-10-30",
    fees: {
      sourceUrl: "https://www.mariage-buze.com/admission",
      taxNote: "料金はすべて税込価格です（公式サイトの表記）。",
      plans: [
        {
          name: "20歳代応援コース／シングルマザー応援コース",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録料", value: "33,000円" },
            { label: "月会費", value: "13,200円" },
            { label: "お見合い費", value: "無料" },
            { label: "成婚料", value: "275,000円" },
          ],
        },
        {
          name: "ゴールドコース",
          rows: [
            { label: "入会金", value: "55,000円" },
            { label: "登録料", value: "55,000円" },
            { label: "月会費", value: "16,500円" },
            { label: "お見合い費", value: "無料" },
            { label: "成婚料", value: "275,000円" },
          ],
        },
        {
          name: "New プラチナコース",
          rows: [
            { label: "入会金", value: "77,000円" },
            { label: "登録料", value: "55,000円" },
            { label: "月会費", value: "19,800円" },
            { label: "お見合い費", value: "無料" },
            { label: "成婚料", value: "275,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ（日本結婚相談所連盟）正規加盟店", sourceUrl: "https://www.mariage-buze.com/" },
    holiday: { value: "不定休", sourceUrl: "https://www.mariage-buze.com/" },
  },

  // 2026-10-31 追加（GSC「結婚相談所ハッピーカムカム銀座サロン 中央区」10.8位）。
  // 料金は公式 /system/ の「アガペAコース ※こちらの1プランです。」。登録料は表の下の「＊別途、初回に限り登録料がかかります」。
  // 期限付きの特典（10/31時点「～10月末まで」、12/3時点「～12月末まで」）は内容が変わるため載せない。加盟はフッター「ハッピーカムカムはIBJの加盟店です」。
  // 電話受付は銀座サロンのページ「お電話でも年中無休で相談予約承ります 8:00~22:00」。サロンの営業時間の記載はないため書かない。
  // 2026-12-03: 料金・所在地・電話受付を公式で再確認（変更なし）。恵比寿サロンを追加（/ebisu/ の所在地は全角表記「広尾１丁目9−１９ ＦＬＥＧ広尾ＦＵＳＥ 501」）。
  "結婚相談所ハッピーカムカム恵比寿サロン-7874": {
    checkedAt: "2026-12-03",
    note: {
      value: "公式サイトの恵比寿サロン案内では、所在地は東京都渋谷区広尾1丁目9-19 FLEG広尾FUSE 501、恵比寿駅・広尾駅からそれぞれ徒歩6分ほどと記載されています。",
      sourceUrl: "https://www.1rankue.com/ebisu/",
    },
    fees: {
      sourceUrl: "https://www.1rankue.com/system/",
      taxNote: "各金額は税込です（公式サイトの表記）。登録料は初回のみ別途かかると記載されています。",
      plans: [
        {
          name: "アガペAコース（公式サイト記載の1プラン）",
          rows: [
            { label: "入会金", value: "88,000円" },
            { label: "登録料", value: "33,000円（初回のみ）" },
            { label: "お見合い料", value: "11,000円" },
            { label: "月会費", value: "16,500円" },
            { label: "ご成婚料", value: "242,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ加盟店", sourceUrl: "https://www.1rankue.com/" },
    hours: { label: "電話での相談予約", value: "8:00~22:00（年中無休）", sourceUrl: "https://www.1rankue.com/" },
  },
  "結婚相談所ハッピーカムカム銀座サロン-becd": {
    checkedAt: "2026-12-03",
    note: {
      value: "公式サイトの銀座サロン案内では、所在地は中央区銀座4丁目13-8 ソフィアスクエア銀座404、東銀座駅から徒歩1分・銀座駅から徒歩3分・JR有楽町駅から徒歩6分と記載されています。",
      sourceUrl: "https://www.1rankue.com/ginza/",
    },
    fees: {
      sourceUrl: "https://www.1rankue.com/system/",
      taxNote: "各金額は税込です（公式サイトの表記）。登録料は初回のみ別途かかると記載されています。",
      plans: [
        {
          name: "アガペAコース（公式サイト記載の1プラン）",
          rows: [
            { label: "入会金", value: "88,000円" },
            { label: "登録料", value: "33,000円（初回のみ）" },
            { label: "お見合い料", value: "11,000円" },
            { label: "月会費", value: "16,500円" },
            { label: "ご成婚料", value: "242,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ加盟店", sourceUrl: "https://www.1rankue.com/" },
    hours: { label: "電話での相談予約", value: "8:00~22:00（年中無休）", sourceUrl: "https://www.1rankue.com/ginza/" },
  },

  // 2026-10-31 追加（GSC「ibj メンバーズ 神戸 店 レビュー」5.7位・「ibjメンバーズ クチコミ」）。
  // 料金は全店共通の /price（税抜を大きく、括弧内に税込）。お見合い料の記載はないため書かない。
  // 営業時間・定休日・アクセスは /kobe/ の店舗情報。運営は公式トップ「東証プライム上場企業・株式会社IBJが運営する結婚相談所」。
  // 2026-12-07: /price の料金が12/4のサイトリニューアル後に改定（活動サポート費199,500→250,000円・月会費15,500→17,000円・成婚料200,000→250,000円、税抜）。
  //   /kobe/ の住所・営業時間・定休日・アクセスも同日に再確認し一致。
  "結婚相談所IBJメンバーズ-神戸店-f92b": {
    checkedAt: "2026-12-22",
    note: {
      value: "公式サイトのお知らせによると、神戸店は2026年12月末で営業を終了し、2027年1月より大阪店へ統合すると案内されています。営業していたのは、JR三ノ宮駅から徒歩3分の「井門三宮ビル」9階でした。",
      sourceUrl: "https://www.loungemembers.com/newstopics/ejLFhZ6O",
    },
    fees: {
      sourceUrl: "https://www.loungemembers.com/price",
      taxNote: "公式サイトの表記（税抜金額と、括弧内に税込金額）のまま記載しています。",
      plans: [
        {
          name: "基本料金（全店共通）",
          rows: [
            { label: "登録料", value: "30,000円（税込33,000円）" },
            { label: "活動サポート費", value: "250,000円（税込275,000円）" },
            { label: "月会費", value: "17,000円（税込18,700円）" },
            { label: "成婚料", value: "250,000円（税込275,000円）" },
          ],
        },
      ],
    },
    federation: { value: "IBJ直営（株式会社IBJが運営する結婚相談所）", sourceUrl: "https://www.loungemembers.com/" },
    hours: { value: "10:00 〜 19:00", sourceUrl: "https://www.loungemembers.com/kobe/" },
    holiday: { value: "火曜日", sourceUrl: "https://www.loungemembers.com/kobe/" },
  },

  // 2026-10-31 追加（GSC「20代30代専門の結婚相談所エンエール 広島店 広島市 レビュー」5.3位）。
  // 公式トップの料金表（「2025年6月現在」）。大変身プランの成婚料のみ「(税込)」の表記がないため、表記どおり区別して載せる。
  // 加盟は「東証プライム上場企業IBJの正規加盟店です」。営業時間・定休日はフッターの「広島本通サロン」欄。
  "エンエール-de0c": {
    checkedAt: "2026-10-31",
    note: {
      value: "公式サイトでは店舗を「広島本通サロン」（広島市中区本通7-29 アイビービル7F、広島電鉄市内線本通駅・アストラムライン本通駅より徒歩1分）と案内しています。",
      sourceUrl: "https://en-yell.jp/",
    },
    fees: {
      sourceUrl: "https://en-yell.jp/",
      taxNote: "公式サイトの料金表は「2025年6月現在」の表記です。大変身プランの成婚料以外の金額には「(税込)」と記載されています。",
      plans: [
        {
          name: "フルサポートプラン",
          rows: [
            { label: "初期費用", value: "48,000円(税込)" },
            { label: "月会費", value: "12,000円(税込)" },
            { label: "お見合い料", value: "0円" },
            { label: "成婚料", value: "165,000円(税込)" },
          ],
        },
        {
          name: "大変身プラン",
          rows: [
            { label: "初期費用", value: "100,000円(税込)" },
            { label: "月会費", value: "12,000円(税込)" },
            { label: "お見合い料", value: "0円" },
            { label: "成婚料", value: "200,000円（公式の料金表に税込・税抜の表記なし）" },
          ],
        },
      ],
    },
    federation: { value: "IBJ正規加盟店", sourceUrl: "https://en-yell.jp/" },
    hours: { value: "AM10:00〜PM20:00(完全予約制)", sourceUrl: "https://en-yell.jp/" },
    holiday: { value: "不定休", sourceUrl: "https://en-yell.jp/" },
  },

  // 2026-10-31 追加（GSC「＞大阪 結婚相談所相談 結婚物語」9.5位）。掲載名は「大阪ベース」だが、公式の拠点名は「大阪梅田サロン」（同じ阪急グランドビル20F）。
  // 料金は /price/ のフルサポートプラン。加盟は公式トップ「IBJ・TMS・BIUの3連盟に加盟」。営業時間・定休は /osaka/ の拠点情報。
  "結婚相談所-結婚物語-大阪ベース-53f3": {
    checkedAt: "2026-10-31",
    note: {
      value: "公式サイトでは「結婚物語。大阪梅田サロン」（大阪市北区角田町8-47 阪急グランドビル20F、各線「大阪駅」「梅田駅」から徒歩2〜5分）として案内されています。",
      sourceUrl: "https://kekkon-monogatari.com/osaka/",
    },
    fees: {
      sourceUrl: "https://kekkon-monogatari.com/price/",
      taxNote: "金額はすべて税込です（公式サイトの表記）。公式サイトでは、入会時に初期費用208,000円と月会費2か月分33,000円を合わせた241,000円を支払うと記載されています。",
      plans: [
        {
          name: "フルサポートプラン",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録費", value: "55,000円" },
            { label: "活動サポート費", value: "120,000円" },
            { label: "月会費", value: "16,500円/月" },
            { label: "お見合い料", value: "0円" },
            { label: "成婚料", value: "220,000円" },
            { label: "更新料", value: "66,000円/年（3年目以降1年ごと）" },
          ],
        },
      ],
    },
    federation: { value: "IBJ・TMS・BIUの3連盟に加盟", sourceUrl: "https://kekkon-monogatari.com/" },
    hours: { value: "10:00〜19:00", sourceUrl: "https://kekkon-monogatari.com/osaka/" },
    holiday: { value: "火曜日・夏季休業・年末年始休業", sourceUrl: "https://kekkon-monogatari.com/osaka/" },
  },

  // 2026-10-31 追加（9月「みやぎ結婚支援センター レビュー」7.0位・表示30 → 10月は表示なし）。
  // 宮城県が開設した結婚支援センター（公式FAQ）。民間の連盟加盟ではないため加盟連盟は書かない。
  // 料金は /guide/ の「入会登録料（2年間有効）」と「※月会費、成婚手数料なし」。開所時間・休所日は /about/。
  "みやぎ結婚支援センター-244a": {
    checkedAt: "2026-10-31",
    note: {
      value: "公式サイトでは「宮城県が開設した、独身者の出会いと結婚をサポートする拠点」と案内されています。登録時の年齢が20歳～49歳までの方が対象です。",
      sourceUrl: "https://miya-mari.net/faq/",
    },
    fees: {
      sourceUrl: "https://miya-mari.net/guide/",
      taxNote: "金額は税込です（公式サイトの表記）。",
      plans: [
        {
          name: "会員登録",
          rows: [
            { label: "入会登録料", value: "11,000円（2年間有効）" },
            { label: "20歳代の方", value: "5,500円（入会の面談時点で20歳代の場合）" },
            { label: "月会費・成婚手数料", value: "なし" },
          ],
        },
      ],
    },
    hours: { label: "開所時間", value: "木曜日～月曜日 11時～18時（来所は事前予約制）", sourceUrl: "https://miya-mari.net/about/" },
    holiday: { value: "火・水及び年末年始は休所（火・水が祝日の場合は営業、祝日の翌日は休所）", sourceUrl: "https://miya-mari.net/about/" },
  },
  // 2026-11-03 追加（施主判断「A 出す」10/30）。店舗ページ（https://www.zwei.com/branch/kinki/hyogo/himeji/）の店舗情報欄と料金・プランページ（11/3確認）。
  // 加盟は料金・プランページ「当社は、…IBJの加盟相談所です。」。20代割などの割引は載せない。
  "結婚相談所ツヴァイ-姫路店-86a6": {
    checkedAt: "2026-11-03",
    fees: {
      sourceUrl: "https://www.zwei.com/price/",
      taxNote: "金額は税込です（公式サイトの表記）。公式サイトでは、お見合い料は無料と案内されています。",
      plans: [
        {
          name: "IBJプラン",
          rows: [
            { label: "入会初期費用", value: "129,800円（入会・会員登録事務費用を含みます）" },
            { label: "月会費", value: "18,700円" },
            { label: "成婚料", value: "220,000円（IBJ会員のお相手とのご成婚の場合のみ。ツヴァイ会員同士のご成婚の場合は0円）" },
          ],
        },
        {
          name: "ご紹介プラン",
          rows: [
            { label: "入会初期費用", value: "118,800円" },
            { label: "月会費", value: "15,950円" },
            { label: "成婚料", value: "0円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ（日本結婚相談所連盟）加盟", sourceUrl: "https://www.zwei.com/price/" },
    hours: { value: "11:00-19:00　※土・日曜日は10:30オープン", sourceUrl: "https://www.zwei.com/branch/kinki/hyogo/himeji/" },
    holiday: { value: "毎週火曜日・木曜日　※定休日が祝日の場合は、営業します。", sourceUrl: "https://www.zwei.com/branch/kinki/hyogo/himeji/" },
  },

  // 料金はサービス・料金ページ（1プラン制）、営業時間・定休日・所属は ABOUT ページの事業所欄（11/3確認）。
  // 公式サイト（特定商取引法に基づく表記を含む）に所在地の記載はなく、活動拠点を「大阪府 奈良県」としているため note に書く。
  "東大阪の結婚相談所Scena-シーナ-IBJ加盟店-f9bd": {
    checkedAt: "2026-11-03",
    note: { value: "公式サイトでは、活動拠点を「大阪府 奈良県」と案内されています。", sourceUrl: "https://scena-marriage.com/about" },
    fees: {
      sourceUrl: "https://scena-marriage.com/service-price",
      taxNote: "金額は税込です（公式サイトの表記）。公式サイトでは1プラン制と案内されています。",
      plans: [
        {
          name: "料金（1プラン制）",
          rows: [
            { label: "初期費用", value: "88,000円" },
            { label: "月会費", value: "11,000円" },
            { label: "お見合い費", value: "無料" },
            { label: "ご成婚料", value: "220,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ（日本結婚相談所連盟）加盟", sourceUrl: "https://scena-marriage.com/about" },
    hours: { value: "09:00~19:00　※お問い合わせフォームや公式LINEでのお問い合わせは24時間受け付けております", sourceUrl: "https://scena-marriage.com/about" },
    holiday: { value: "水曜日", sourceUrl: "https://scena-marriage.com/about" },
  },

  // 料金はプラン・料金ページ、営業時間・定休日はアクセスページの「結婚相談所Enishell 小田原」欄（11/3確認）。
  // トライアルプランは「入会金/なし」と「お見合いが成立した段階で入会金・登録費のお支払い」が同じページで食い違うため載せない。移籍者向け割引も載せない。
  "結婚相談所Enishell-小田原-78c7": {
    checkedAt: "2026-11-03",
    fees: {
      sourceUrl: "https://enishell.jp/menu/",
      taxNote: "金額は税込です（公式サイトの表記）。写真撮影料・お見合いのキャンセル料・パーティー参加費用は別途と記載されています。",
      plans: [
        {
          name: "スタンダードプラン",
          rows: [
            { label: "入会金", value: "55,000円" },
            { label: "登録料", value: "22,000円" },
            { label: "月会費", value: "12,100円" },
            { label: "お見合い料", value: "無料" },
            { label: "ご成婚料", value: "220,000円" },
          ],
        },
        {
          name: "マイペースプラン",
          rows: [
            { label: "入会金", value: "55,000円" },
            { label: "登録料", value: "22,000円" },
            { label: "月会費", value: "7,700円" },
            { label: "お見合い料", value: "2,200円" },
            { label: "ご成婚料", value: "220,000円" },
          ],
        },
        {
          name: "プレミアムプラン",
          rows: [
            { label: "入会金", value: "55,000円" },
            { label: "登録料", value: "22,000円" },
            { label: "月会費", value: "16,500円" },
            { label: "お見合い料", value: "無料" },
            { label: "ご成婚料", value: "220,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ（日本結婚相談所連盟）正規加盟店", sourceUrl: "https://enishell.jp/" },
    hours: { value: "08:00～20:00(会員の方へのサポートは時間外も対応いたします）", sourceUrl: "https://enishell.jp/access/" },
    holiday: { value: "年中無休（e-mail・ｼｮｰﾄﾒｰﾙ受付24時間）", sourceUrl: "https://enishell.jp/access/" },
  },

  // 料金は料金プランページ、受付時間・定休日はトップページの相談所概要欄（11/3確認）。
  // 料金プランページに税込・税抜の表記がないため、その旨を taxNote に書く。お試しプランは載せない。
  "結婚相談-婚活サポート-結愛花-yumeka-7d88": {
    checkedAt: "2026-11-03",
    fees: {
      sourceUrl: "https://www.konkatuyumeka.com/fee/",
      taxNote: "公式サイトの料金プランページには、税込・税抜の表記がありません。",
      plans: [
        {
          name: "オンラインプラン",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録料", value: "44,000円" },
            { label: "月会費", value: "7,700円" },
            { label: "活動サポート費", value: "有料" },
            { label: "お見合い料", value: "一回につき525円" },
            { label: "ご成婚料", value: "110,000円" },
          ],
        },
        {
          name: "スタンダードプラン",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録料", value: "44,000円" },
            { label: "活動サポート費", value: "内容により無料" },
            { label: "月会費", value: "11,000円" },
            { label: "お見合い料", value: "無料（上限200件）" },
            { label: "ご成婚料", value: "220,000円" },
          ],
        },
        {
          name: "プレミアムプラン",
          rows: [
            { label: "入会金", value: "33,000円" },
            { label: "登録料", value: "77,000円" },
            { label: "活動サポート費", value: "無料" },
            { label: "月会費", value: "16,500円" },
            { label: "お見合い料", value: "無料（上限200件）" },
            { label: "ご成婚料", value: "220,000円" },
          ],
        },
      ],
    },
    federation: { value: "IBJ（日本結婚相談所連盟）正規加盟店", sourceUrl: "https://www.konkatuyumeka.com/" },
    hours: { label: "受付時間", value: "10:00～21:00", sourceUrl: "https://www.konkatuyumeka.com/" },
    holiday: { value: "不定休", sourceUrl: "https://www.konkatuyumeka.com/" },
  },
};

export function agencyOfficial(slug: string): AgencyOfficial | null {
  return AGENCY_OFFICIAL[slug] ?? null;
}

export function officialCheckedLabel(o: AgencyOfficial) {
  return `${jpDate(o.checkedAt)}に公式サイトで確認`;
}

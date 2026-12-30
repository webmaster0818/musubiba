/*
 * 結婚相談所24社の料金（2026-10-08 新設）。
 *
 * 値は /compare/ に掲載済みの「各社公式サイトの実査値」をそのまま数値化したもので、
 * 新しい金額は一切作っていない。
 * 2026-10-14: 提携先のうち naco-do・セブン・スマリッジ・マーズカフェ・エン婚活・サンマリエ・
 * パートナーエージェント・フィオーレを公式サイトで再確認し、食い違っていた値を修正。下限がレンジで示されているものは下限を取り、
 * 公表が確認できなかった項目は null にして「非公表」と表示する。
 * 2026-10-23: ムスベル・ツヴァイ・オーネット・nikoブライダルを公式サイトで再確認。ムスベル・ツヴァイ・オーネットは料金改定後の値に更新。
 * オーネットの成婚料は相手により0円/220,000円に分かれるため null（順位・総額の計算から外す）。
 * 2026-11-17: エン婚活エージェントの料金（登録料33,000円・月会費16,500円・お見合い料/成婚料0円）を公式料金ページ https://en-konkatsu.com/price/ で再確認（変更なし。FEE_CHECKED はレビュー全体の確認日のため 10-27 のまま）。
 * 2026-11-14: マーズカフェの入会金改定（A・Bコース66,000円→88,000円、乗り換え限定55,000円→77,000円）を公式料金ページで確認し、初期費用を110,000円に更新。
 * 2026-10-26: マリッジプロ（公式 prop-p.com/price/）・リングベル（公式 ringbell-marriage.com/price）を公式サイトで確認し、
 * 未確認（—）だった月会費・初期費用・成婚料を下限値で登録。プラン別の金額は PLAN_FEES に持つ。
 * 2026-11-20: マリッジプロの料金を同ページで再確認（既存4プランは変更なし）。対象条件の限られる乗換えプラン・パパママキッズ婚活は
 * PLAN_FEES にだけ追加し、FEES の下限（社間の順位比較用）は従来どおり男性・女性・U-28・地方の4プランから取る。
 * FEE_CHECKED はレビューページの料金確認日表記と揃えるため 10-26 のまま。
 * 2026-11-21: スマリッジ（11/19 から不正アクセスでサービス停止中・施主判断待ち）と11月に確認済みのマーズカフェ・ウェルスマを除く21社を
 * 各社公式の料金ページで照合。FEES・PLAN_FEES の値はすべて公式と一致したため金額は変更せず、FEE_CHECKED を 2026-11-21 に更新し、
 * 各レビューページの料金確認日表記も同日に揃えた。東京フォリパートナーの initialText は公式の項目名に合わせ「入会金」→「初期費用」に修正。
 * nikoブライダル（男性婚活プラン：30〜40代男性限定）・マリッジプロ（乗換え・パパママキッズ）・Code For Marriage（スタンダード基準）は
 * 対象条件のない基準プランで FEES を持つ方針のまま（対象条件つきプランの金額は各レビューページに記載）。
 * 2026-11-22: セブン結婚相談所を公式料金ページ（https://seven-007.net/price/ ）で再照合（入会金9,800円・月会費9,800円・成婚料50,000円で一致）。
 *   スマリッジは公式サイトがメンテナンス表示（11/19からサービス一時停止）で料金ページを確認できないため、最後に照合した 11-15 を FEE_CHECKED に記録。
 *   比較表の注記用に checkedByDate() を追加。
 * 2026-11-23: naco-do（https://naco-do.com/price ・ /premium）・サンマリエ（https://www.sunmarie.co.jp/price/ ）・セブン（https://seven-007.net/price/ ）・
 *   フィオーレ（https://www.total-marriage.com/pricing/ ）の料金を公式で再照合し、FEES と各レビューの料金表の値はすべて一致（金額の変更なし）。
 *   350e2d8 と同じく FEE_CHECKED は据え置き、各レビューの料金表見出し（ReviewFacts の checkedOn）を feeCheckedOn() で FEE_CHECKED から出す形にした。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま）で照合できないため、FEE_CHECKED は 11-15 のまま。
 *   あわせてムスベル（https://www.musbell.co.jp/price/ ）も /compare/sunmarie-vs-musbell/ の掲載値と一致することを確認（FEE_CHECKED は据え置き）。
 * 2026-11-25: パートナーエージェント（https://www.p-a.jp/guide/course/ ・公式トップの注記）とエン婚活エージェント（https://en-konkatsu.com/price/ ・
 *   /faq/ ・ /repayment-rule/ ）の料金を公式で再照合し、FEES と両レビューの料金表の値はすべて一致（金額の変更なし）。733ed7d と同じく FEE_CHECKED は
 *   据え置き、両レビューの料金表見出しと本文の料金確認日を feeCheckedOn() で FEE_CHECKED から出す形にした（口コミの確認日は voicesCheckedOn で従来の日付）。
 * 2026-11-26: エン婚活エージェントの全額返金保証規約（https://en-konkatsu.com/repayment-rule/ ・2026年7月1日改定）・よくあるご質問（/faq/ Q7・Q48・Q58）・
 *   料金（/price/）・公式トップを照合し、レビューの返金保証の条件・対象外7項目・返金時期・紹介人数とエリアの記載はすべて一致（訂正なし）。
 *   返金規約・FAQ の確認日を RULE_CHECKED / ruleCheckedOn() で出す形にした（料金の FEE_CHECKED は据え置き）。
 *   あわせて /knowledge/kaiyaku/ のムスベル（9/22 固定だったクーリング・オフ14日の記載）を公式で照合し一致、RULE_CHECKED から表示。
 * 2026-11-27: エン婚活エージェントの料金を公式料金ページ（https://en-konkatsu.com/price/ ：登録料33,000円・月会費16,500円・休会中7,150円・退会と休会の申し出期限）と
 *   /faq/ Q58（お見合い料・成婚料は一切かからない）で再照合し、FEES・レビューの料金表の値はすべて一致（金額の変更なし）。/knowledge/cost/ の「8月16日に再確認」
 *   の直書きを FEE_CHECKED 由来にするため、FEE_CHECKED を 2026-11-27 に更新した。スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま）で
 *   料金ページを確認できないため、FEE_CHECKED は 11-15 のまま。
 *   成婚率の表記の照合日を RATE_CHECKED / rateCheckedOn() で持つ形にした（/knowledge/seikon-ritsu/ とレビューの成婚率の記載）。
 * 2026-11-30: IBJメンバーズ（https://www.loungemembers.com/price ：登録料33,000円＋活動サポート費219,450円・月会費17,050円・成婚料220,000円）と
 *   ムスベル（https://www.musbell.co.jp/price/ ：3コースの初期費用33,000円＋入会金148,500円／330,000円／451,000円・月会費16,500円／17,000円・
 *   お見合い料 カジュアル11,000円・成婚料330,000円）を公式で再照合し、FEES・PLAN_FEES の値はすべて一致（金額の変更なし）。
 *   /compare/ibj-vs-musbell/ の確認日の直書き（8/3・10/23）を FEE_CHECKED 由来にするため、両社の FEE_CHECKED を 2026-11-30 に更新した。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社ニュースにも続報なし）で料金ページを確認できないため、FEE_CHECKED は 11-15 のまま。
 * 2026-12-02: 東京フォリパートナー（https://folli.jp/price/ ）・エクセレンス青山（https://www.excellence-aoyama.jp/price.html ）・Code For Marriage（https://cf-m.jp/price ）・
 *   サンマリエ（https://www.sunmarie.co.jp/price/ ）・フィオーレ（https://www.total-marriage.com/pricing/ ）の料金を公式で再照合し、FEES の値はすべて一致（金額の変更なし）。
 *   5社の FEE_CHECKED を 2026-12-02 に更新。エクセレンス青山は男性ラグジュアリーコースの5名以降のお見合い料が8,800円（女性は5,500円）で、レビューの料金表を男女別に修正。
 *   フィオーレは 12/1〜12/28 のキャンペーンでフィオーレコースの入会登録費が0円（基準の金額は変更なし）。
 * 2026-12-05: 12/4 に各公式（マーズカフェ https://marzcafe.com/price/ ・ウェルスマ https://www.wealsma.com/plan-2/ ・流山おおたかの森 https://n-otakanomori.com/price/ ）で
 *   照合済みの3社（FEES の値はすべて一致）の FEE_CHECKED を 2026-12-04 に更新。あわせて nikoブライダル（https://www.niko-bridal.jp/plan ）・
 *   ツヴァイ（https://www.zwei.com/price/ ）・オーネット（https://onet.co.jp/service/entry/ ・ /service/entry/prestige/ ）・
 *   マリッジプロ（https://prop-p.com/price/ ）の料金を公式で照合し、FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。4社の FEE_CHECKED を 2026-12-05 に更新。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社ニュースにも続報なし）で料金ページを確認できないため、FEE_CHECKED は 11-15 のまま。
 * 2026-12-06: naco-do（https://naco-do.com/price ・ /premium）・セブン（https://seven-007.net/price/ ）・Bridalチューリップ（https://bridal-tulip.info/BasicPlan.htm ）・
 *   ベルロード（https://online.bell-road.com/plan/ の料金表画像）・P!っと縁結び（https://pi-enmusubi.pipjapan.co.jp/plan/ ）・ヒーローマリッジ（https://heromarriage.jp/newplan/ ）・
 *   パートナーエージェント（https://www.p-a.jp/guide/course/ ）の料金を公式で照合し、FEES・PLAN_FEES の値はすべて一致（金額の変更なし）。7社の FEE_CHECKED を 2026-12-06 に更新。
 *   naco-do は公式トップで入会金0円キャンペーンの期間延長（対象：11/13〜12/6に無料面談を予約した方）を告知しており、レビューの「終了」の記載を是正。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社ニュースにも続報なし）で料金ページを確認できないため、FEE_CHECKED は 11-15 のまま。
 * 2026-12-07: エン婚活エージェント（https://en-konkatsu.com/price/ ・ /faq/ Q58）・ムスベル（https://www.musbell.co.jp/price/ ）・エクセレンス青山（https://www.excellence-aoyama.jp/price.html ）・
 *   Code For Marriage（https://cf-m.jp/price ）・サンマリエ（https://www.sunmarie.co.jp/price/ ）・東京フォリパートナー（https://folli.jp/price/ ）の料金は公式と一致（金額の変更なし）。
 *   IBJメンバーズは公式料金ページ（https://www.loungemembers.com/price ）と /faq の「料金はどれぐらいかかりますか？」が、12/4 の公式サイトリニューアル後に
 *   登録料33,000円＋活動サポート費275,000円（旧219,450円）・月会費18,700円（旧17,050円）・成婚料275,000円（旧220,000円）に変わっていたため是正（改定日の告知は公式に見当たらず）。
 *   7社の FEE_CHECKED を 2026-12-07 に更新。スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社ニュースにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-07(2): naco-do（https://naco-do.com/ ・ /price ・ /premium の料金画像）を再照合し、FEES・PLAN_FEES の値は一致（金額の変更なし）。FEE_CHECKED を 2026-12-07 に。
 *   入会金0円キャンペーンは対象（11/13〜12/6に無料面談を予約）の受付期間が終了したため、レビューの記載を「受付期間は終了」に是正。
 * 2026-12-08: マーズカフェ（https://marzcafe.com/price/ ）・ウェルスマ（https://www.wealsma.com/plan-2/ ・3プラン）・流山おおたかの森（https://n-otakanomori.com/price/ ）・
 *   リングベル（https://ringbell-marriage.com/price ・3プラン）・nikoブライダル（https://www.niko-bridal.jp/plan ）・ツヴァイ（https://www.zwei.com/price/ ）・
 *   オーネット（https://onet.co.jp/service/entry/ ・ /service/entry/prestige/ ）・マリッジプロ（https://prop-p.com/price/ ・7プラン）の料金を公式で照合し、
 *   FEES・PLAN_FEES の値はすべて一致（金額の変更なし）。8社の FEE_CHECKED を 2026-12-08 に更新。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-09: フィオーレ（https://www.total-marriage.com/pricing/ ・6プランと12/28までのキャンペーン）・セブン（https://seven-007.net/price/ ）・
 *   Bridalチューリップ（https://bridal-tulip.info/BasicPlan.htm ・3プラン）・ベルロード（https://online.bell-road.com/plan/ の料金表画像2枚）・
 *   P!っと縁結び（https://pi-enmusubi.pipjapan.co.jp/plan/ ）・ヒーローマリッジ（https://heromarriage.jp/newplan/ ）・パートナーエージェント（https://www.p-a.jp/guide/course/ ）の
 *   料金を公式で照合し、FEES・PLAN_FEES の値はすべて一致（金額の変更なし）。7社の FEE_CHECKED を 2026-12-09 に更新。
 *   ヒーローマリッジのレビューの料金表にあった成婚料の割引の記載を、公式の条件（当社主催イベントでIBJ会員以外の方と結婚が決まった場合は50%）に合わせて訂正。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-11: エン婚活エージェント（https://en-konkatsu.com/price/ ・ /faq/ Q58）・ムスベル（https://www.musbell.co.jp/price/ ・3コース）・
 *   エクセレンス青山（https://www.excellence-aoyama.jp/price.html ・男女別コース）・Code For Marriage（https://cf-m.jp/price ・3プラン）・
 *   サンマリエ（https://www.sunmarie.co.jp/price/ ）・東京フォリパートナー（https://folli.jp/price/ ・5コース）・
 *   IBJメンバーズ（https://www.loungemembers.com/price ：登録料33,000円＋活動サポート費275,000円・月会費18,700円・成婚料275,000円）・
 *   naco-do（https://naco-do.com/price ・ /premium の料金画像の代替テキスト）・ヒーローマリッジ（https://heromarriage.jp/newplan/ ・ /help-tradelaw/ ）の料金を
 *   公式で照合し、FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。9社の FEE_CHECKED を 2026-12-11 に更新。
 *   ヒーローマリッジのレビューに、公式の乗り換え特典（https://heromarriage.jp/change/ ）と返金保証の条件6項目（/newplan/）を追記。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-12: マーズカフェ（https://marzcafe.com/price/ ・3コース）・ウェルスマ（https://www.wealsma.com/plan-2/ ・3プラン）・流山おおたかの森（https://n-otakanomori.com/price/ ）・
 *   リングベル（https://ringbell-marriage.com/price ・3プラン）・nikoブライダル（https://www.niko-bridal.jp/plan ・2プラン）・ツヴァイ（https://www.zwei.com/price/ ・2プラン、headless で取得）・
 *   オーネット（https://onet.co.jp/service/entry/ ・ /service/entry/prestige/ ）・マリッジプロ（https://prop-p.com/price/ ）の料金を公式で照合し、FEES の値はすべて一致。
 *   8社の FEE_CHECKED を 2026-12-12 に更新。マリッジプロは公式 price ページが 2026-12-11 に更新され、乗換えプラン（男性・女性）の掲載がなくなったため
 *   PLAN_FEES とレビュー・/compare/cheap/ の記載から外した（男性・女性・U-28・地方・パパママキッズ婚活の5プランは金額一致）。
 *   あわせて Bridalチューリップ（https://bridal-tulip.info/BasicPlan.htm ・3プランと入会金の内訳・ /Trial.htm ）・セブン（https://seven-007.net/price/ ）も公式と一致し、FEE_CHECKED を 2026-12-12 に。
 *   両社と上記のうちマーズカフェを除く7社（マーズカフェ・ベルロードは 0:00 受け皿強化の10日ルール対象のため据え置き）のレビュー本文に残っていた料金確認日の直書きを feeCheckedOn() 由来にした。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-13: ベルロード（https://online.bell-road.com/plan/ の料金表画像2枚）・P!っと縁結び（https://pi-enmusubi.pipjapan.co.jp/plan/ ・2プラン）・
 *   パートナーエージェント（https://www.p-a.jp/guide/course/ ・3コースと割引プラン）・フィオーレ（https://www.total-marriage.com/pricing/ ・6プラン）の料金を公式で照合し、
 *   FEES の値はすべて一致（金額の変更なし）。4社の FEE_CHECKED を 2026-12-13 に更新。/compare/cheap/ のフィオーレの注記に残っていた
 *   旧「フレキシブル（月会費7,700円）」を、公式の現行コース「スマートコース（月会費17,600円・成婚料220,000円）」に訂正。
 *   ベルロードのレビュー本文の料金確認日の直書き（11/21）を feeCheckedOn() 由来にした（対象ファイルの最終変更 12/2 から10日経過）。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。

 * 2026-12-14: エン婚活エージェント（https://en-konkatsu.com/price/ ）・ムスベル（https://www.musbell.co.jp/price/ ・3コース）・エクセレンス青山（https://www.excellence-aoyama.jp/price.html ・男女別コース）・
 *   Code For Marriage（https://cf-m.jp/price ・3プラン）・サンマリエ（https://www.sunmarie.co.jp/price/ ）・東京フォリパートナー（https://folli.jp/price/ ・5コース）・
 *   IBJメンバーズ（https://www.loungemembers.com/price ）・naco-do（https://naco-do.com/price ・ /premium の料金画像）・ヒーローマリッジ（https://heromarriage.jp/newplan/ ）の料金を公式で照合し、
 *   FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。9社の FEE_CHECKED を 2026-12-14 に更新。naco-do の入会金0円キャンペーンは公式トップで新たに
 *   「12/11〜12/19に無料面談を予約した方」が対象と告知されており、レビューの「受付期間は終了」の記載を是正。
 *   スマリッジは公式サイトが引き続きメンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-15: セブン（https://seven-007.net/price/ ）・Bridalチューリップ（https://bridal-tulip.info/BasicPlan.htm ・3プランと入会金の内訳・ /SpecialCourse.htm ・ /Trial.htm ）・
 *   流山おおたかの森（https://n-otakanomori.com/price/ ）・マーズカフェ（https://marzcafe.com/price/ ・3コース）・nikoブライダル（https://www.niko-bridal.jp/plan ・2プラン）・
 *   ツヴァイ（https://www.zwei.com/price/ ・2プランと割引、headless で取得）・オーネット（https://onet.co.jp/service/entry/ ・ /service/entry/prestige/ ・ /service/qa/ ）・
 *   マリッジプロ（https://prop-p.com/price/ ・5プラン）・リングベル（https://ringbell-marriage.com/price ・3プラン）の料金を公式で照合し、
 *   FEES・PLAN_FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。9社の FEE_CHECKED を 2026-12-15 に更新。
 *   スマリッジは公式サイト（https://s-marriage.jp/ → /maintenance/）が引き続き緊急メンテナンス表示（11/19 第一報のまま・運営会社 https://www.semo.co.jp/ のお知らせにも続報なし）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-16: ウェルスマ（https://www.wealsma.com/plan-2/ ・3プラン）・ベルロード（https://online.bell-road.com/plan/ の料金表画像2枚・ /sitsu/ ・ /zyo/ ）・
 *   P!っと縁結び（https://pi-enmusubi.pipjapan.co.jp/plan/ ・2プラン）・パートナーエージェント（https://www.p-a.jp/guide/course/ ・3コースと割引プラン）・
 *   フィオーレ（https://www.total-marriage.com/pricing/ ・6プラン）の料金・割引・返金条件を公式で照合し、FEES・PLAN_FEES の値はすべて一致（金額の変更なし）。
 *   5社の FEE_CHECKED を 2026-12-16 に更新。トップの一覧に直書きされていた P!っと縁結びの月会費「7,700円〜」は公式の 11,000円〜 に是正。
 * 2026-12-17: ムスベル・エクセレンス青山・Code For Marriage・サンマリエ・東京フォリパートナー・IBJメンバーズ・naco-do・ヒーローマリッジの料金を、
 *   12/14 と同じ公式の料金ページで照合し、FEES の値はすべて一致（金額の変更なし）。8社の FEE_CHECKED を 2026-12-17 に更新。
 *   エン婚活エージェントは公式サイト全体がメンテナンス表示（HTTP 503）で照合できないため、FEE_CHECKED は 12-14 のまま。
 *   スマリッジは引き続き緊急メンテナンス表示（11/19 第一報のまま）で、FEE_CHECKED は 11-15 のまま。
 * 2026-12-21: セブン（https://seven-007.net/price/ ）・Bridalチューリップ（https://bridal-tulip.info/BasicPlan.htm ・3プラン）・
 *   流山おおたかの森（https://n-otakanomori.com/price/ ）・nikoブライダル（https://www.niko-bridal.jp/plan ・2プラン）・
 *   リングベル（https://ringbell-marriage.com/price ・3プラン）の料金を公式で照合し、FEES・PLAN_FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。
 *   5社の FEE_CHECKED を 2026-12-21 に更新。フィオーレ（https://www.total-marriage.com/pricing/ ）も6プランと12/28 18:00までのキャンペーンが一致したが、
 *   レビューの確認日表記が中途解約の条件・店舗数を含むため FEE_CHECKED は 12-16 のまま。
 * 2026-12-22: マーズカフェ（https://marzcafe.com/price/ ・3コース）・ツヴァイ（https://www.zwei.com/price/ ・2プランと割引4種、headless で取得）・
 *   オーネット（https://onet.co.jp/service/entry/ ・ /service/entry/prestige/ ）・マリッジプロ（https://prop-p.com/price/ ・5プランと中途解約の規定）・
 *   ベルロード（https://online.bell-road.com/plan/ の料金表画像2枚）・P!っと縁結び（https://pi-enmusubi.pipjapan.co.jp/plan/ ・ /faq ・ /news ）を公式で照合し、
 *   FEES・PLAN_FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。6社の FEE_CHECKED を 2026-12-22 に更新。
 * 2026-12-28: エン婚活エージェントは公式サイトの再開を確認し、https://en-konkatsu.com/price/ ・ /faq/ Q57・Q58 で照合。FEES の値は一致（金額の変更なし）。FEE_CHECKED を 2026-12-28 に更新。
 * 2026-12-29: フィオーレ（https://www.total-marriage.com/pricing/ ・6プラン、公式サイト割、中途解約の条件、店舗案内の16店舗）を公式で照合し、FEES・レビューの料金表は一致（金額の変更なし）。
 *   登録費0円のキャンペーンは12/28で終了。12/29〜1/4 予約分の「お年玉キャンペーン」（フィオーレコースの初期費用20％オフ）は期間限定のため基準の金額に入れない。FEE_CHECKED を 2026-12-29 に更新。
 * 2026-12-30: エン婚活エージェント（https://en-konkatsu.com/price/ ・ /faq/ Q58 ・ /repayment-rule/ ）・マーズカフェ（https://marzcafe.com/price/ ・3コース）・
 *   エクセレンス青山（https://www.excellence-aoyama.jp/price.html ・男女別コース）の料金を公式で照合し、FEES・各レビューの料金表の値はすべて一致（金額の変更なし）。
 *   3社の FEE_CHECKED を 2026-12-30 に、エン婚活エージェントの RULE_CHECKED を 2026-12-30 に更新。
 *
 * ここを作った理由: このサイトが競合に対して持っている唯一の資産は
 * 「24社の料金を同じ基準で並べたデータ」であるため、各レビューページから
 * 「その相談所が24社の中でどの位置にあるか」を出せるようにする。
 */

export type Fee = {
  slug: string;
  name: string;
  /** 月会費の下限（円・税込）。公表が確認できなければ null */
  monthly: number | null;
  /** 入会時にかかる費用の下限（円・税込）。公表が確認できなければ null */
  initial: number | null;
  /** 成婚料（円・税込）。0 は「成婚料なし」と公表されているもの。null は未確認 */
  success: number | null;
  /** 画面に出す表記（/compare/ と同じ文言） */
  monthlyText: string;
  initialText: string;
  type: string;
};

export const FEES: Fee[] = [
  { slug: "naco-do", name: "naco-do（ナコード）", monthly: 16800, initial: 66000, success: 0, monthlyText: "月会費16,800円", initialText: "初期費用66,000円／成婚料0円", type: "オンライン型・成婚料0円" },
  { slug: "seven", name: "セブン結婚相談所", monthly: 9800, initial: 9800, success: 50000, monthlyText: "月会費9,800円", initialText: "入会金9,800円／成婚料50,000円", type: "IBJ加盟・低価格" },
  { slug: "bridal-tulip", name: "Bridalチューリップ", monthly: 7550, initial: 105000, success: 180000, monthlyText: "月会費7,550円〜12,950円", initialText: "入会金105,000円（42歳以上プランは150,800円）／成婚料180,000円", type: "仲人型・3連盟加盟" },
  { slug: "excellence-aoyama", name: "エクセレンス青山", monthly: 7700, initial: 55000, success: 220000, monthlyText: "月会費7,700円〜", initialText: "入会金55,000円〜220,000円（コース別）／成婚料220,000円", type: "ハイスペック特化" },
  { slug: "smartread", name: "スマリッジ", monthly: 9900, initial: 6600, success: 0, monthlyText: "月会費9,900円", initialText: "初期費用6,600円", type: "低初期費用・オンライン" },
  { slug: "bellroad", name: "ベルロード縁結びサポート", monthly: 9800, initial: 30000, success: 80000, monthlyText: "月会費9,800円（1ヶ月プラン）", initialText: "入会金30,000円／成婚料80,000円", type: "サブスク型・IBJ加盟" },
  { slug: "nagareyama-otakanomori", name: "流山おおたかの森の相談所", monthly: 9900, initial: 165000, success: 220000, monthlyText: "月会費9,900円", initialText: "初期費用165,000円／成婚料220,000円", type: "地域密着・IBJ加盟" },
  { slug: "mars-cafe", name: "マーズカフェ", monthly: 7700, initial: 110000, success: 220000, monthlyText: "月会費7,700円〜11,000円", initialText: "入会金88,000円＋登録料22,000円／成婚料220,000円", type: "仲人型・IBJ/TMS加盟" },
  { slug: "code-for-marriage", name: "Code For Marriage", monthly: 11000, initial: 77000, success: 220000, monthlyText: "月会費11,000円（スタンダード）", initialText: "入会費77,000円／成婚料220,000円", type: "年代別プランあり" },
  { slug: "pitto", name: "P!っと縁結び", monthly: 11000, initial: 88000, success: 220000, monthlyText: "月会費11,000円〜16,500円", initialText: "初期費用88,000円〜110,000円／成婚料220,000円", type: "ピップ運営・全国対応" },
  // 2026-11-16: 公式「プラン内容」(https://www.wealsma.com/plan-2/)でマイペースプランの料金変更を確認（旧: 初期49,800円・月11,800円・成婚料149,800円）。下限値で登録し、プラン別は PLAN_FEES に持つ
  { slug: "wellsma", name: "ウェルスマ", monthly: 9800, initial: 19800, success: 109800, monthlyText: "月会費9,800円〜19,800円", initialText: "初期費用19,800円〜49,800円／成婚料109,800円〜149,800円（プラン別）", type: "オンライン仲人型" },
  { slug: "niko-bridal", name: "nikoブライダル", monthly: 13200, initial: 110000, success: 220000, monthlyText: "月会費13,200円（男性婚活プラン16,500円）", initialText: "初期費用110,000円／成婚料220,000円", type: "大阪・仲人型" },
  { slug: "en-konkatsu", name: "エン婚活エージェント", monthly: 16500, initial: 33000, success: 0, monthlyText: "月会費16,500円", initialText: "登録料33,000円／成婚料0円", type: "オンライン型" },
  { slug: "hero-marriage", name: "ヒーローマリッジ", monthly: 14300, initial: 165000, success: 220000, monthlyText: "月会費14,300円〜27,500円", initialText: "初期費用165,000円／成婚料220,000円", type: "男性専門" },
  { slug: "musbell", name: "ムスベル", monthly: 16500, initial: 181500, success: 330000, monthlyText: "月会費16,500円〜17,000円", initialText: "初期費用33,000円＋入会金148,500円〜451,000円（コース別）／成婚料330,000円", type: "仲人・データ併用型" },
  { slug: "zwei", name: "ツヴァイ", monthly: 15950, initial: 118800, success: 0, monthlyText: "月会費15,950円（ご紹介プラン）／18,700円（IBJプラン）", initialText: "入会初期費用118,800円（ご紹介プラン・成婚料0円）／129,800円（IBJプラン・IBJ会員との成婚時のみ成婚料220,000円）", type: "大手・データマッチング" },
  { slug: "onet", name: "オーネット", monthly: 13200, initial: 99000, success: null, monthlyText: "月会費13,200円〜24,200円", initialText: "入会時費用99,000円〜143,000円／成婚料はIBJ会員との成婚時のみ220,000円（オーネット会員同士は0円・別途交際サポート料27,500円）", type: "大手・会員数多数" },
  { slug: "sunmarie", name: "サンマリエ", monthly: 18700, initial: 165000, success: 220000, monthlyText: "月会費18,700円", initialText: "入会金33,000円＋初期活動費132,000円／成婚料220,000円", type: "仲人型・1981年創業" },
  { slug: "folli-partner", name: "東京フォリパートナー", monthly: 16500, initial: 110000, success: 250000, monthlyText: "月会費16,500円〜22,000円", initialText: "初期費用110,000円〜250,000円（入会金・登録料＋活動サポート費）／成婚料250,000円〜300,000円", type: "少人数担当・成婚重視" },
  { slug: "ibj-members", name: "IBJメンバーズ", monthly: 18700, initial: 308000, success: 275000, monthlyText: "月会費18,700円", initialText: "初期費用308,000円／成婚料275,000円", type: "IBJ直営・大手" },
  { slug: "partner-agent", name: "パートナーエージェント", monthly: 14300, initial: 99000, success: 220000, monthlyText: "月会費14,300円〜26,400円", initialText: "登録料33,000円＋初期費用66,000円〜／成婚料220,000円", type: "成婚重視・コンシェルジュ" },
  { slug: "fiore", name: "FIORE（フィオーレ）", monthly: 5830, initial: 33000, success: null, monthlyText: "月会費5,830円〜17,600円", initialText: "入会登録費33,000円／成婚料0円〜220,000円（コース別）", type: "仲人型＋AI・会員検索" },
  { slug: "marriage-pro", name: "マリッジプロ", monthly: 9000, initial: 80000, success: 180000, monthlyText: "月会費9,000円〜13,000円", initialText: "入会金＋登録料80,000円〜110,000円／成婚料180,000円〜220,000円（プラン別）", type: "IBJ加盟・20代30代専門" },
  { slug: "ringbell", name: "リングベル", monthly: 17600, initial: 55000, success: 109800, monthlyText: "月会費17,600円〜22,000円", initialText: "入会金55,000円〜242,000円／成婚料109,800円〜220,000円（プラン別）", type: "IBJ加盟・オンライン型" },
];

/**
 * 各社の料金を公式サイトで最後に確認した日（2026-10-21 新設）。
 * 根拠は各レビューページの「最終更新／料金は○月○日に公式サイトで確認」の記載。
 * 日付は "YYYY-MM-DD"。確認日の記録がなく月しか分からない社は "YYYY-MM" とし、approx を立てる
 * （画面では「○月時点の当サイト調査値」と表示し、公式確認日とは書かない）。
 * 料金を再確認したら、ここを更新すれば /compare/cheap/ の確認日表記がすべて追従する。
 */
export type FeeChecked = { date: string; approx?: boolean };
export const FEE_CHECKED: Record<string, FeeChecked> = {
  "naco-do": { date: "2026-12-17" },
  seven: { date: "2026-12-21" },
  "bridal-tulip": { date: "2026-12-21" },
  "excellence-aoyama": { date: "2026-12-30" },
  // 2026-11-22: スマリッジは /compare/online/ で 2026-11-15 に公式料金を再照合済み（一致）。11/19 からサービス一時停止中で、
  // 11/22 時点は公式サイトがメンテナンス表示のため料金ページを確認できない。最後に確認できた 11-15 を記録する。
  // 2026-12-29: 12/28 の再開告知後、公式の料金案内が表示されるようになり照合（6,600円・9,900円・0円で一致）。
  smartread: { date: "2026-12-29" },
  bellroad: { date: "2026-12-22" },
  "nagareyama-otakanomori": { date: "2026-12-21" },
  "mars-cafe": { date: "2026-12-30" },
  "code-for-marriage": { date: "2026-12-17" },
  pitto: { date: "2026-12-22" },
  wellsma: { date: "2026-12-16" },
  "niko-bridal": { date: "2026-12-21" },
  "en-konkatsu": { date: "2026-12-30" },
  "hero-marriage": { date: "2026-12-22" },
  musbell: { date: "2026-12-17" },
  zwei: { date: "2026-12-22" },
  onet: { date: "2026-12-22" },
  sunmarie: { date: "2026-12-17" },
  "folli-partner": { date: "2026-12-17" },
  "ibj-members": { date: "2026-12-17" },
  "partner-agent": { date: "2026-12-27" },
  fiore: { date: "2026-12-29" },
  "marriage-pro": { date: "2026-12-22" },
  ringbell: { date: "2026-12-21" },
};

/** "2026-10-14" → "2026年10月14日"、"2026-06" → "2026年6月" */
export function jpDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return day ? `${y}年${m}月${day}日` : `${y}年${m}月`;
}

/** 画面表示用の確認日ラベル。記録がない社は null */
export function checkedLabel(slug: string) {
  const c = FEE_CHECKED[slug];
  if (!c) return null;
  return c.approx ? `${jpDate(c.date)}時点の当サイト調査値（公式での確認日の記録なし）` : `${jpDate(c.date)}に公式サイトで確認`;
}

/** 料金表の見出し用（"2026年11月21日" 形式）。記録がない社はビルドを止める */
export function feeCheckedOn(slug: string) {
  const c = FEE_CHECKED[slug];
  if (!c) throw new Error(`FEE_CHECKED に ${slug} がありません`);
  return c.approx ? `${jpDate(c.date)}時点` : jpDate(c.date);
}

/**
 * 料金以外の公式の定め（返金保証規約・解約規定・よくある質問など）を照合した日。料金の FEE_CHECKED とは別に記録する。
 * 規約を再照合したら、ここを更新すればレビュー本文の確認日表記が追従する。
 */
export const RULE_CHECKED: Record<string, string> = {
  // 2026-12-28: 公式の復旧後に /repayment-rule/（2026年7月1日改定）・/faq/ を再照合し一致
  // 2026-12-30: /repayment-rule/（2026年7月1日改定・第5項 対象外(1)〜(7)）・/faq/ Q58 を再照合し一致
  "en-konkatsu": "2026-12-30",
  // 2026-11-26: ムスベル https://www.musbell.co.jp/faq/〈途中で解約できますか？〉（クーリング・オフ 通常8日・プラスコース14日）と /price/ の中途解約の注記で照合し一致
  // 2026-11-30: 同FAQ〈途中で解約できますか？〉（契約期間内の休会可・クーリング・オフ 通常コース8日以内／プラスコース14日以内）で再照合し一致
  musbell: "2026-11-30",
};

/** 規約・FAQ の確認日（"2026年11月26日" 形式）。記録がない社はビルドを止める */
export function ruleCheckedOn(slug: string) {
  const d = RULE_CHECKED[slug];
  if (!d) throw new Error(`RULE_CHECKED に ${slug} がありません`);
  return jpDate(d);
}

/**
 * 成婚率など実績の表記を公式サイトで照合した日。料金・規約とは別に記録する。
 * 再照合したら、ここを更新すれば /knowledge/seikon-ritsu/ とレビュー本文の確認日表記が追従する。
 */
export const RATE_CHECKED: Record<string, string> = {
  // 2026-11-27: 公式トップ・/price/・/faq/ に成婚率の記載なし。公式ドメイン内の旧ページ2件に表記が残る
  // （/top2/：noindex・旧料金の記載あり「6ヵ月以上活動を続けたお客様の成婚率は30％」、/difference_marriage-agency/：料金比較は2022年1月現在
  //  「6ヵ月未満活動を続けたお客様の成婚率は27%」。算出式はいずれも「年間成婚退会者数÷毎月の平均活動会員数×100」）。
  // 2026-12-28: 公式の復旧後に再照合し、上記の旧ページ2件の表記も変更なし。/faq/ Q38 に「成婚者のうち約80％の方が、活動開始1年以内に成婚」（成婚率ではない）。
  "en-konkatsu": "2026-12-28",
  // 2026-11-28: 公式「成婚率へのこだわり」（https://www.p-a.jp/visitor/method/）の画像内グラフで 21.7%
  //  （注記※1 年間成婚退会者÷年間平均在籍会員数×100／※3 2023年4月～2024年3月の成婚退会者実績）。
  //  「会員プロフィールと活動実績」（https://www.p-a.jp/introduce/data/）の画像では 49.8%
  //  （注記 2022年10月～2023年3月コンシェルジュコースとエグゼクティブコースにおける「成婚退会者数」÷「総退会者数」）。
  //  9月に記録した「27%（2022年10月〜2023年3月）」は公式の現行表示と一致しないため差し替え。NEWS & TOPICS に新しい公表なし。
  // 2026-11-29: 両ページの画像を再度目視し 21.7%（※1・※3 の注記も同じ）・49.8% とも変更なし。会社情報 NEWS（/company/news/）にも成婚率の新しい公表なし。
  "partner-agent": "2026-11-29",
  // 2026-11-30: 公式トップ（https://online.bell-road.com/ ）は画像の「成婚期間平均7カ月」「99％がお見合い実施」のみで成婚率の％数値なし。
  //  よくある質問（/sitsu/）「成婚とは、互いに結婚する意思を持つことを指します。基本的には男性がプロポーズを行い、女性がそれを受け入れれば『成婚』」で一致。
  bellroad: "2026-11-30",
  // 2026-11-30: 公式トップ・よくあるご質問（https://pi-enmusubi.pipjapan.co.jp/faq ）「成婚とは『婚約』した状態…またはそれらと同等の成果」で一致。
  //  サイトマップ全ページを検索し、成婚率の数値はIBJ「成婚白書」等の引用のみで自社の成婚率の公表なし。
  pitto: "2026-11-30",
  // 2026-11-30: 公式「実績で見るIBJメンバーズ」（https://www.loungemembers.com/result ）「1/2以上 ※2025年1月～12月期間での主要コース実績
  //  （一定期間内における全退会者のうち成婚退会者の割合・IBJシステム外での成婚を含む）」・お見合い実現率94%（2025年1月～6月にプロフィールを公開した会員）で一致。
  "ibj-members": "2026-11-30",
  // 2026-12-01: 公式トップ（https://naco-do.com/ ）・/premium・/price・/area・sitemap.xml 掲載ページに自社の成婚率の％数値なし
  //  （/area の FAQ は「一般的に20%から50%程度」という業界一般の記述のみ）。7/5 に記録した「41.3%（自社発表）」は公式で確認できないため一覧から外し非公表に。
  //  公称は「婚約までの平均期間6.6ヶ月」「成婚相手に出会うまでのデート人数 平均6.4人」。
  // 2026-12-07: 公式トップ・/price・/premium を再確認し、成婚率の％数値の記載なし（「成婚までの平均活動期間6.6ヶ月」のみ）。
  "naco-do": "2026-12-07",
  // 2026-12-01: 公式トップ（https://www.wealsma.com/ ）の画像「1年以内の成婚率86.1%」と注記※1「2025年1月〜12月の成婚退会者のうち1年以内に成婚した割合」で一致。
  //  分母は成婚退会者（全退会者ではない）。
  wellsma: "2026-12-01",
  // 2026-12-01: 公式トップ（https://bridal-tulip.info/ ）に「成婚率60％以上」「1年以内の成婚率70%以上」。注記は後者に付く
  //  「当相談所の『成婚退会者数/全退会者数』で算出された成婚率の内、1年以内にご成婚された方の割合（2010年～2026年1月実績）」。60%以上そのものに期間の注記はない。
  // 2026-12-02: 公式トップを再確認し同じ記載（/review/bridal-tulip/・/compare/tulip-vs-musbell/・/mens/ に残っていた期間の注記の範囲のずれを是正）。
  "bridal-tulip": "2026-12-02",
  // 2026-12-01: 公式サイト（https://heromarriage.jp/ ）sitemap.xml 掲載の242ページを検索。自社の成婚率の％数値なし
  //  （成婚率の記載は IBJ 成婚白書など外部データの引用のみ。トップは成婚者個人のお見合い成立率・仮交際進展率の事例）。
  "hero-marriage": "2026-12-01",
  // 2026-12-01: 公式サイト（https://seven-007.net/ ）トップ・/price/・/support/・/qa/・/greeting/ ほか wp-sitemap の固定ページに成婚率の記載なし。
  seven: "2026-12-01",
  // 2026-12-02: 公式「フォリパートナーについて」（https://folli.jp/about/ ）・/first/・/another/ で「成婚率71.5%」「算出期間：直近1年間2025年12月～2026年12月」
  //  「算出方法：成婚退会者÷全退会者数（相談所以外での成婚者数は除く）」。率は同じで、算出期間の表記が 10/21 時点の 2025年10月〜2026年10月から更新。
  //  /faq/ の「成婚率はどのくらいですか？」は「2025年9月～2026年9月実績」の表記のまま。
  "folli-partner": "2026-12-02",
  // 2026-12-02: 公式「エクセレンス青山について」（https://www.excellence-aoyama.jp/aboutus.html ）・/reason.html に「成婚率85.7％」
  //  「※2019年1月～12月実績 ※男性会員を対象に算出 ※算出方法：成婚退会者数 ÷ 総退会者数（成婚退会＋通常退会）」で一致。
  "excellence-aoyama": "2026-12-02",
  // 2026-12-02: 公式トップ（https://www.total-marriage.com/ ）「成婚率 2012年～2025年 52.0%」
  //  「※2012年～2025年の全退会者（16,692名）のうち、当社サービスを利用して成婚退会された方（8,684名）の割合」で一致。
  fiore: "2026-12-02",
  // 2026-12-02: 公式トップ・/price/（https://www.sunmarie.co.jp/price/ ）に「1年以内の成婚率86.3%」と注記※1「2023年1月〜2024年12月の成婚退会者実績」。
  //  分母の記載なし。/knowledge/seikon-ritsu/ の 9/6 の「非公表」は誤りのため訂正。
  // 2026-12-07: 公式トップ・/price/ で「1年以内の成婚率86.3%」・注記※1「2023年1月〜2024年12月の成婚退会者実績」を再確認（変更なし）。
  sunmarie: "2026-12-07",
  // 2026-12-02: 公式サイト（https://cf-m.jp/ ）トップ・/reason・/price・/faq・/company に自社の成婚率の％数値なし（/reason の数値はIBJ全体のデータ）。
  "code-for-marriage": "2026-12-02",
};

/** 成婚率の表記の確認日（"2026年11月27日" 形式）。記録がない社はビルドを止める */
export function rateCheckedOn(slug: string) {
  const d = RATE_CHECKED[slug];
  if (!d) throw new Error(`RATE_CHECKED に ${slug} がありません`);
  return jpDate(d);
}

/**
 * 比較表の注記用。社ごとの確認日を同じ日付でまとめて
 * 「A・Bは2026年11月21日、Cは2026年11月15日」の形にする（joiner で「は」「=」を切り替え）。
 */
export function checkedByDate(items: { slug: string; label: string }[], joiner = "は") {
  const groups = new Map<string, string[]>();
  for (const it of items) {
    const c = FEE_CHECKED[it.slug];
    if (!c) throw new Error(`FEE_CHECKED に ${it.slug} がありません`);
    const key = c.approx ? `${jpDate(c.date)}時点` : jpDate(c.date);
    groups.set(key, [...(groups.get(key) ?? []), it.label]);
  }
  return [...groups.entries()].map(([d, labels]) => `${labels.join("・")}${joiner}${d}`).join("、");
}

/** 指定した社の確認時期の範囲（"2026年5月〜10月" 形式） */
export function checkedRange(slugs: string[]) {
  const ds = slugs.map((s) => FEE_CHECKED[s]?.date).filter((d): d is string => !!d).sort();
  if (!ds.length) return null;
  const [y1, m1] = ds[0].split("-").map(Number);
  const [y2, m2] = ds[ds.length - 1].split("-").map(Number);
  if (y1 === y2) return m1 === m2 ? `${y1}年${m1}月` : `${y1}年${m1}月〜${m2}月`;
  return `${y1}年${m1}月〜${y2}年${m2}月`;
}

export const FEE_SURVEY_NOTE =
  "金額はいずれも、各社公式サイトの掲載値（税込）を当サイトが確認したものです。範囲で示されている項目は、下限の金額を採用しています。";

/** 月会費を公表している社の中での安い順の順位。公表していなければ null */
export function monthlyRank(slug: string) {
  const known = FEES.filter((f) => f.monthly !== null).sort((a, b) => a.monthly! - b.monthly!);
  const i = known.findIndex((f) => f.slug === slug);
  return i < 0 ? null : { rank: i + 1, total: known.length, value: known[i].monthly! };
}

/** 成婚料を公表している社の中での安い順の順位。 */
export function successRank(slug: string) {
  const known = FEES.filter((f) => f.success !== null).sort((a, b) => a.success! - b.success!);
  const i = known.findIndex((f) => f.slug === slug);
  return i < 0 ? null : { rank: i + 1, total: known.length, value: known[i].success! };
}

/** 初期費用を公表している社の中での安い順の順位。 */
export function initialRank(slug: string) {
  const known = FEES.filter((f) => f.initial !== null).sort((a, b) => a.initial! - b.initial!);
  const i = known.findIndex((f) => f.slug === slug);
  return i < 0 ? null : { rank: i + 1, total: known.length, value: known[i].initial! };
}

/** 1年活動した場合の概算（初期費用＋月会費×12＋成婚料）。未公表の項目があれば null。 */
export function oneYearTotal(slug: string): number | null {
  const f = FEES.find((x) => x.slug === slug);
  if (!f || f.monthly === null || f.initial === null || f.success === null) return null;
  return f.initial + f.monthly * 12 + f.success;
}

/**
 * 件数に応じてかかる費用まで含めたプラン別の料金（2026-10-24 新設）。
 * FEES は「初期費用＋月会費×12＋成婚料」の下限比較用で、お見合い料や交際成立時の手数料を持たない。
 * そのため、件数で総額が変わる社の「1年で成婚した場合の目安」はここから計算する（金額を各ページに直書きしない）。
 * - bridal-tulip: 公式「BasicPlan」料金表（2026-10-21確認、2026-10-24・2026-10-25に同値を再確認）。
 *   perKosai＝直コンタクト事務手数料及び交際開始アドバイス料（交際・連絡先交換1件成立ごと）。
 * - musbell: 公式「コース・料金」ページ（2026-10-23確認）。料金表に交際成立時の費用の項目はない（2026-10-24確認）ため perKosai は null。
 */
export type PlanFee = {
  slug: string;
  plan: string;
  initial: number;
  monthly: number;
  /** お見合い1件ごとの費用（無料は0） */
  perOmiai: number;
  /** 交際成立1件ごとの費用。料金表に項目がなければ null */
  perKosai: number | null;
  success: number;
  /** 公式に記載された申込の対象条件（誰でも選べるプランは省略） */
  eligibility?: string;
};

export const PLAN_FEES: PlanFee[] = [
  { slug: "bridal-tulip", plan: "Aプラン", initial: 105000, monthly: 7550, perOmiai: 8800, perKosai: 20300, success: 180000 },
  { slug: "bridal-tulip", plan: "Bプラン", initial: 105000, monthly: 12950, perOmiai: 6100, perKosai: 0, success: 180000 },
  { slug: "bridal-tulip", plan: "42歳以上プラン", initial: 150800, monthly: 11250, perOmiai: 8800, perKosai: 10100, success: 180000 },
  { slug: "musbell", plan: "カジュアルコース", initial: 181500, monthly: 16500, perOmiai: 11000, perKosai: null, success: 330000 },
  { slug: "musbell", plan: "レギュラーコース", initial: 363000, monthly: 16500, perOmiai: 0, perKosai: null, success: 330000 },
  { slug: "musbell", plan: "エクセレントコース", initial: 484000, monthly: 17000, perOmiai: 0, perKosai: null, success: 330000 },
  // marriage-pro: 公式「料金・サポート内容」ページ（2026-10-26確認・税込）。initial は入会金＋登録料。
  { slug: "marriage-pro", plan: "男性プラン", initial: 110000, monthly: 13000, perOmiai: 0, perKosai: null, success: 220000 },
  { slug: "marriage-pro", plan: "女性プラン", initial: 100000, monthly: 12000, perOmiai: 0, perKosai: null, success: 220000 },
  { slug: "marriage-pro", plan: "U-28プラン", initial: 80000, monthly: 11000, perOmiai: 0, perKosai: null, success: 180000 },
  { slug: "marriage-pro", plan: "地方プラン", initial: 95000, monthly: 9000, perOmiai: 0, perKosai: null, success: 220000 },
  // 2026-11-20: 同じ公式ページ（https://prop-p.com/price/ ）で乗換えプラン2種とパパママキッズ婚活を確認して追加。既存4プランの値も同日に再確認（変更なし）。
  // 交際成立時の費用は料金表に項目がない（記載なし）ため perKosai は null。パパママキッズ婚活は登録料・月会費が「無料」、お見合い料3,000円、紹介件数10件。
  // 2026-12-12: 公式 price ページ（2026-12-11 更新）に乗換えプラン（男性・女性）の掲載がなくなったため PLAN_FEES から外した（公式ドメイン内の検索でも料金の記載なし）。
  { slug: "marriage-pro", plan: "パパママキッズ婚活", initial: 30000, monthly: 0, perOmiai: 3000, perKosai: null, success: 200000, eligibility: "18歳以下のお子様と同居のシングルマザー・シングルファーザーの方" },
  // ringbell: 公式「料金プラン」ページ（2026-10-26確認・税込）。2026-12-04: 12/1 改定（ハイブリッド入会金119,800円・月会費18,700円／コミットメント月会費22,000円）を公式で確認して反映（施主 mi26rock 12/4「新料金に直して」）。お見合い料なし（公式FAQ）。
  { slug: "ringbell", plan: "ベーシック", initial: 55000, monthly: 17600, perOmiai: 0, perKosai: null, success: 109800 },
  { slug: "ringbell", plan: "ハイブリッド", initial: 119800, monthly: 18700, perOmiai: 0, perKosai: null, success: 220000 },
  { slug: "ringbell", plan: "コミットメント", initial: 242000, monthly: 22000, perOmiai: 0, perKosai: null, success: 220000 },
  // wellsma: 公式「プラン内容」ページ（https://www.wealsma.com/plan-2/ ・2026-11-16確認・税込）。お見合い料0円（同ページの比較表）。
  { slug: "wellsma", plan: "マイペースプラン", initial: 19800, monthly: 9800, perOmiai: 0, perKosai: null, success: 109800 },
  { slug: "wellsma", plan: "サポートプラン", initial: 49800, monthly: 15800, perOmiai: 0, perKosai: null, success: 149800 },
  { slug: "wellsma", plan: "プレミアムプラン", initial: 49800, monthly: 19800, perOmiai: 0, perKosai: null, success: 149800 },
];

export function planFee(slug: string, plan: string): PlanFee {
  const p = PLAN_FEES.find((x) => x.slug === slug && x.plan === plan);
  if (!p) throw new Error(`PLAN_FEES に ${slug} / ${plan} がありません`);
  return p;
}

/** 当サイトの試算の前提（1年で成婚・お見合い月1件＝年12件・交際成立1件） */
export const PLAN_SCENARIO = { months: 12, omiai: 12, kosai: 1 };

/** 初期費用＋月会費×月数＋お見合い料×件数＋交際成立時の費用×件数（＋成婚料） */
export function planTotal(p: PlanFee, opts: { months?: number; omiai?: number; kosai?: number; seikon?: boolean } = {}) {
  const { months = PLAN_SCENARIO.months, omiai = PLAN_SCENARIO.omiai, kosai = PLAN_SCENARIO.kosai, seikon = true } = opts;
  return p.initial + p.monthly * months + p.perOmiai * omiai + (p.perKosai ?? 0) * kosai + (seikon ? p.success : 0);
}

/** slug の料金行（無ければビルドを止める） */
export function feeOf(slug: string): Fee {
  const f = FEES.find((x) => x.slug === slug);
  if (!f) throw new Error(`FEES に ${slug} がありません`);
  return f;
}

/** 金額の表示（null は「非公表」） */
export function yenOr(n: number | null) {
  return n === null ? "非公表" : `${n.toLocaleString("ja-JP")}円`;
}

/** 123456 → "123,456円" */
export function yen(n: number) {
  return `${n.toLocaleString("ja-JP")}円`;
}

/** 1年総額を出せる社だけで並べたときの安い順の順位。 */
export function totalRank(slug: string) {
  const rows = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
    .filter((r): r is { slug: string; total: number } => r.total !== null)
    .sort((a, b) => a.total - b.total);
  const i = rows.findIndex((r) => r.slug === slug);
  return i < 0 ? null : { rank: i + 1, total: rows.length, value: rows[i].total, rows };
}

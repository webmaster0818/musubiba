import Link from "next/link";
import { KON_BRANDS, KON_CHECKED, KON_CHECKED_1214, KON_MONTHLY_STAT, KON_MONTHLY_STAT_1214, KON_NEW_1214, KON_OPERATOR, KON_PLANS, konUrl, type KonBrand } from "@/data/steins-kon";
import { feeOf, oneYearTotal, checkedByDate } from "@/data/fees";

/*
 * 子持ち婚・R婚・田舎婚・ピュア婚の4レビューに共通する「料金・解約・運営会社・公式の数値」のブロック（2026-12-03 新設）。
 * 4ブランドは料金・規約・会員数表示が共通のため、同じ内容を4ページで別々に書かず、ここで1か所にまとめる。
 * 出典は表示中のブランドの公式URLを出す（4サイトとも同じ記載であることは 2026-12-03 に確認済み）。
 * 2026-12-14: お酒婚・ペット婚・セレブ婚・ヲタ婚・ぽちゃ婚を追加。5ブランドのページでは確認日・会員数表示を 12/14 の値で出す
 * （既存4ブランドのページの表示は 12/3 確認のまま変えない）。
 */

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const th = "px-4 py-3 text-left font-medium text-[#2C2C2C]";
const td = "px-4 py-3";

// 比較に使う月額制・成婚料の低い相談所（金額は data/fees.ts の公式確認値）
const COMPARE_SLUGS = [
  { slug: "naco-do", label: "naco-do" },
  { slug: "bellroad", label: "ベルロード縁結びサポート" },
];

export default function SteinsKonCommon({ current }: { current: KonBrand }) {
  const b = KON_BRANDS[current];
  const siblings = (Object.keys(KON_BRANDS) as KonBrand[]).filter((k) => k !== current);
  const sixMonth = KON_PLANS[2];
  const oneMonth = KON_PLANS[0];
  const isNew = KON_NEW_1214.includes(current);
  const CHECKED = b.checked ?? KON_CHECKED;
  const STAT = b.stat ?? (isNew ? KON_MONTHLY_STAT_1214 : KON_MONTHLY_STAT);
  const TERMS_CHECKED = isNew ? KON_CHECKED_1214 : (b.checked ?? "2026年12月9日");
  const newNames = KON_NEW_1214.map((k) => KON_BRANDS[k].name);

  return (
    <>
      <section className="mb-12" id="price">
        <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">{b.name}の料金（入会金・月会費・お見合い料・成婚料）</h2>
        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
          {b.name}は、入会金・お見合い料・成婚料がかからない<strong>月額制</strong>です。お見合いを希望するお相手が見つかるまでは無料会員として活動でき、お見合いを申し込む段階で有料会員プランへの登録が必要になります。有料会員プランは次の3種類で、期間満了時に自動更新されます。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[#FAF7F2]">
                <th className={th}>プラン</th>
                <th className={th}>支払額（税込・公式）</th>
                <th className={th}>1ヶ月あたり（当サイト算出）</th>
                <th className={th}>12ヶ月続けた場合（当サイト算出）</th>
              </tr>
            </thead>
            <tbody>
              {KON_PLANS.map((p) => (
                <tr key={p.name} className="border-t border-gray-50">
                  <td className={`${td} font-medium text-[#2C2C2C]/70`}>{p.name}</td>
                  <td className={td}>{yen(p.price)}</td>
                  <td className={td}>{p.months === 1 ? yen(p.price) : `約${yen(Math.round(p.price / p.months))}`}</td>
                  <td className={td}>{yen(p.price * (12 / p.months))}</td>
                </tr>
              ))}
              <tr className="border-t border-gray-50">
                <td className={`${td} font-medium text-[#2C2C2C]/70`}>入会金・登録料・お見合い料・成婚料</td>
                <td className={td} colSpan={3}>0円（公式サイトに「お見合い料0円、その他追加費用一切なしの完全月額制」と記載）。ただし利用規約第10条では、お相手と日程が確定したお見合いを合理的な理由なくキャンセルした場合、1件につき5,500円（税込）のキャンセル手数料がかかると定められています（{TERMS_CHECKED}確認）</td>
              </tr>
              <tr className="border-t border-gray-50">
                <td className={`${td} font-medium text-[#2C2C2C]/70`}>お見合い時のお茶代</td>
                <td className={td} colSpan={3}>男性が女性の分も含めて負担（公式FAQでは「高くても2,000円前後」）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">
          ※支払額は<a href={konUrl(current, "traninfo")} {...ext} className="underline">特定商取引法に基づく表示</a>・<a href={konUrl(current, "question")} {...ext} className="underline">よくあるご質問</a>の記載です（{CHECKED}確認）。「1ヶ月あたり」「12ヶ月続けた場合」は当サイトが支払額を月数で割り戻した値で、公式の表示額ではありません。無料会員の期間は含めていません。支払方法は、特定商取引法に基づく表示ではクレジットカードと銀行振込、よくあるご質問では{b.faqPayment ?? "クレジットカード"}と記載されているため、申込時にご確認ください。
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚料の低い他社との1年総額の比較</h2>
        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
          1年間活動して成婚した場合の総額を、当サイトが料金を確認している他社と同じ条件（初期費用＋月会費×12ヶ月＋成婚料）で比較しました。{b.name}は6ヶ月プランを2回契約した場合と、1ヶ月プランを12回更新した場合の2通りで計算しています。
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-[#FAF7F2]"><th className={th}>サービス</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>内訳</th></tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-50">
                <td className={`${td} font-medium text-[#A08447]`}>{b.name}（6ヶ月プラン×2回）</td>
                <td className={td}>{yen(sixMonth.price * 2)}</td>
                <td className={td}>{`${yen(sixMonth.price)}×2回／初期費用・成婚料0円`}</td>
              </tr>
              <tr className="border-t border-gray-50">
                <td className={`${td} font-medium text-[#A08447]`}>{b.name}（1ヶ月プラン×12回）</td>
                <td className={td}>{yen(oneMonth.price * 12)}</td>
                <td className={td}>{`${yen(oneMonth.price)}×12回／初期費用・成婚料0円`}</td>
              </tr>
              {COMPARE_SLUGS.map(({ slug }) => {
                // 金額・確認日は data/fees.ts（FEES・FEE_CHECKED）から出す
                const f = feeOf(slug);
                const total = oneYearTotal(slug);
                return (
                  <tr key={slug} className="border-t border-gray-50">
                    <td className={`${td} font-medium text-[#2C2C2C]/70`}><Link href={`/review/${slug}/`} className="underline">{f.name}</Link></td>
                    <td className={td}>{total === null ? "—" : yen(total)}</td>
                    <td className={td}>{`${f.initialText}／${f.monthlyText}`}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">
          {`※${b.name}は${CHECKED}、他社は${checkedByDate(COMPARE_SLUGS, "＝")}に各社公式サイトで確認した金額です（税込）。他社の金額は当サイトの料金比較と同じ下限値です。比較した2社は結婚相談所の連盟・共有データベース（ベルロード縁結びサポートはIBJ、naco-doはJBA・CONNECT-ship・SCRUM）を利用しており、お相手を探せる会員の範囲が${b.name}とは異なります。料金だけでなく、出会える会員の範囲とサポート内容をあわせてご確認ください。`}
        </p>
      </section>

      <section className="mb-12" id="cancel">
        <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">{b.name}の解約・クーリング・オフ・中途退会</h2>
        <ul className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
          <li><strong>解約の申し出</strong>：お名前・登録電話番号・登録メールアドレス・現在の会員プランを記載し、サポート窓口のメールアドレスへ連絡します。有料会員の会費は自動更新のため、<strong>次回更新日の7日前まで</strong>に連絡する必要があります。7日前を過ぎた場合は、次の更新期間の満了時の解約となります。</li>
          <li><strong>クーリング・オフ</strong>：利用規約第7条では、契約書面を受領した日から起算して8日を経過するまでは、書面・電子メール・お問合せフォームで契約を解除でき、支払った対価は返金されると定めています。</li>
          <li><strong>中途退会</strong>：利用規約第8条では、有料会員は契約期間の途中でも退会でき、解約日から契約満了日までの対価相当額（契約残額）から、その20%（2万円以下）を違約金として差し引いて精算すると定めています。規約には、6ヶ月プラン（98,780円）を5月1日に契約し同月20日に解約した場合、契約残額88,043円から17,609円を差し引いた70,434円を返金するという例が記載されています。</li>
          <li><strong>無料会員</strong>：いつでも退会できます（利用規約第8条）。</li>
          <li><strong>サポート窓口の営業時間</strong>：12:00〜19:00（土日・祝祭日・年末年始を除く）。回答は原則1〜3営業日程度です（よくあるご質問）。</li>
        </ul>
        <p className="text-xs text-[#2C2C2C]/50 leading-relaxed mt-3">
          出典：<a href={konUrl(current, "question")} {...ext} className="underline">よくあるご質問「解約方法について」</a>・<a href={konUrl(current, "userpolicy")} {...ext} className="underline">利用規約</a>（{CHECKED}確認）。解約・返金の条件は契約時の書面が優先されるため、契約前に必ずご確認ください。
        </p>
      </section>

      <section className="mb-12" id="operator">
        <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">運営会社と、同じ会社が運営する専門ブランド</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          <div className="divide-y divide-gray-50">
            {Object.entries({
              運営会社: KON_OPERATOR.name,
              所在地: KON_OPERATOR.address,
              電話番号: KON_OPERATOR.tel,
              運営責任者: KON_OPERATOR.representative,
              設立: KON_OPERATOR.founded,
              資本金: KON_OPERATOR.capital,
              従業員: KON_OPERATOR.employees,
              事業: KON_OPERATOR.business,
            }).map(([k, v]) => (
              <div key={k} className="flex px-6 py-3 text-sm">
                <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">{k}</span>
                <span className="text-[#2C2C2C]">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-3">
          {b.name}・{siblings.map((s) => KON_BRANDS[s].name).join("・")}は、いずれもシュタインズ株式会社が運営する専門婚活サービスです。
          {isNew
            ? `当サイトが${KON_CHECKED_1214}に${newNames.join("・")}の5サイトを確認し、子持ち婚と突き合わせたところ、料金・利用規約・特定商取引法に基づく表示（販売業者・所在地・電話番号）は共通で、異なるのは対象とする会員と入会資格の記載でした（子持ち婚・R婚・田舎婚・ピュア婚の4サイトが共通であることは${KON_CHECKED}に確認）。`
            : `当サイトが${KON_CHECKED}に4サイトを確認したところ、料金・利用規約・特定商取引法に基づく表示（販売業者・所在地・電話番号）は共通で、異なるのは対象とする会員と入会資格の記載でした。公式サイトのフッターに掲載されている${newNames.join("・")}の5サイトも、${KON_CHECKED_1214}に料金・利用規約・特定商取引法に基づく表示が共通であることを確認しました。`}
        </p>
        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-3">
          公式サイトの主要ページ（トップ・サービス・料金・入会資格・よくあるご質問・利用規約）には、IBJなど結婚相談所の連盟に加盟している旨の記載はありません。お相手の紹介は、担当の婚活アドバイザー（仲人）が自社の会員の中から提案する形式と案内されています。なお利用規約第9条には、同社が運営する姉妹サービスの会員を提案する場合があること、提案する地域は原則として同社が指定する地域範囲とし、範囲外に住む会員には毎月の紹介人数を保証しないことが定められています（{TERMS_CHECKED}確認）。
        </p>
        <ul className="space-y-2 text-sm">
          {siblings.map((s) => (
            <li key={s}><Link href={KON_BRANDS[s].path} className="text-[#A08447] underline">{KON_BRANDS[s].name}の評判・口コミ・料金を見る（{KON_BRANDS[s].target}）</Link></li>
          ))}
        </ul>
        <p className="text-xs text-[#2C2C2C]/50 leading-relaxed mt-3">
          出典：<a href={konUrl(current, "traninfo")} {...ext} className="underline">特定商取引法に基づく表示</a>・<a href={KON_OPERATOR.url} {...ext} className="underline">シュタインズ株式会社 会社案内</a>（{CHECKED}確認）。
        </p>
      </section>

      <section className="mb-12" id="numbers">
        <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公式サイトに掲載されている会員数・成婚率について</h2>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
            <thead><tr className="bg-[#FAF7F2]"><th className={th}>公式の表示</th><th className={th}>当サイトの確認結果</th></tr></thead>
            <tbody>
              <tr className="border-t border-gray-50 align-top">
                <td className={`${td} font-medium text-[#2C2C2C]/70`}>{`今月の実績：活動会員数 ${STAT.activeMembers.toLocaleString("ja-JP")}人・マッチング件数 ${STAT.matchings.toLocaleString("ja-JP")}組`}</td>
                <td className={td}>{isNew ? `当サイトが${KON_CHECKED_1214}に確認した姉妹ブランド9サイトのトップページに同じ数値が表示されていました。` : "4サイトのトップページに同じ数値が表示されていました。"}このため、{b.name}単独の会員数ではないと考えられます。{b.name}単独の会員数は公表されていません。また、ページの説明文（meta description）には「登録会員数は2万人超え」とあり、トップページの表示と一致していません。</td>
              </tr>
              <tr className="border-t border-gray-50 align-top">
                <td className={`${td} font-medium text-[#2C2C2C]/70`}>成婚率62.1%</td>
                <td className={td}>公式サイトでは「2019年度7月時点」の数値と記載されています。算出方法（分母・分子）の記載はなく、{isNew ? "姉妹ブランドの各サイト" : "4サイト"}とも同じ数値です。</td>
              </tr>
              <tr className="border-t border-gray-50 align-top">
                <td className={`${td} font-medium text-[#2C2C2C]/70`}>平均活動期間3ヶ月</td>
                <td className={td}>公式サイトの定義は「初めてのお見合いから交際開始まで」の期間です。成婚までの期間ではありません。</td>
              </tr>
              <tr className="border-t border-gray-50 align-top">
                <td className={`${td} font-medium text-[#2C2C2C]/70`}>退会率4.7%</td>
                <td className={td}>「御交際成立前に退会された方」の割合と記載されています。対象期間の記載はありません。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">
          出典：<a href={konUrl(current, "")} {...ext} className="underline">{b.name} 公式トップ</a>（{CHECKED}確認）。成婚率は相談所ごとに算出方法が異なるため、他社の数値と単純に比較することはできません。最新の数値と定義は無料登録時または公式サイトでご確認ください。
        </p>
      </section>
    </>
  );
}

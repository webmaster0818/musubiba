import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「歯科医師 出会いがない」。歯科医師の人数・勤務先・職場（歯科診療所）の規模に絞る。
// 医師の数字は /knowledge/ishi/、医療職の未婚率の横並びと医療職向けの割引は /knowledge/iryou-jujisha/ に任せる。
// 特記のないものは 2026-12-28 に当サイトが直接取得して確認。
//
// ■ 歯科医師数・男女・施設業務の種別：厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」2 歯科医師 表9（R06_kekka-2.pdf）
// ■ 性・年齢階級別：同 表10／施設の種別×年齢・平均年齢：同 表11／主たる診療科：同 表12
// ■ 男女別の診療所の開設者・勤務者：同 統計表1（R06_DL-toukeihyo.xlsx 統計表１ 行47〜56）。割合は当サイト計算（shika_calc.csv）
// ■ 歯科診療所数・開設者別：厚生労働省「令和5(2023)年医療施設(静態・動態)調査・病院報告の概況」医療施設調査 表3・本文（02sisetu05.pdf）
// ■ 歯科診療所の常勤換算従事者数：同 表25。1施設あたりは「常勤換算従事者数÷66,818施設」で当サイト計算
// ■ 未婚率：総務省「令和４年就業構造基本調査」第25表（statInfId=000040077283）。歯科医師は「その他の保健医療従事者」に含まれ単独では算出できない
//   （区分の値は /knowledge/iryou-jujisha/ と同じ。2026-12-27 計算）
// ■ エクセレンス青山 ドクターコース：/knowledge/iryou-jujisha/ の 2026-12-27 確認分（今回は再取得していない）

const CHECKED = "2026年12月28日";
const MHLW_R6_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/index.html";
const MHLW_R6_DENT_PDF = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-2.pdf";
const MHLW_R6_TABLE = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/xls/R06_DL-toukeihyo.xlsx";
const IRYOSD_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/23/";
const IRYOSD_PDF = "https://www.mhlw.go.jp/toukei/saikin/hw/iryosd/23/dl/02sisetu05.pdf";
const T25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077283";

const total = [
  { item: "総数", n24: "103,652人", r24: "100.0%", n22: "105,267人", diff: "−1,615人（−1.5%）" },
  { item: "男性", n24: "75,455人", r24: "72.8%", n22: "77,854人", diff: "−2,399人（−3.1%）" },
  { item: "女性", n24: "28,197人", r24: "27.2%", n22: "27,413人", diff: "+784人（+2.9%）" },
];

const byAge = [
  { age: "29歳以下", all: "5,943人", m: "3,045人", f: "2,898人", fr: "48.8%" },
  { age: "30〜39歳", all: "16,119人", m: "9,797人", f: "6,322人", fr: "39.2%" },
  { age: "40〜49歳", all: "19,701人", m: "12,831人", f: "6,870人", fr: "34.9%" },
  { age: "50〜59歳", all: "21,558人", m: "16,012人", f: "5,546人", fr: "25.7%" },
  { age: "60〜69歳", all: "22,970人", m: "19,235人", f: "3,735人", fr: "16.3%" },
  { age: "70歳以上", all: "13,975人", m: "12,321人", f: "1,654人", fr: "11.8%" },
  { age: "総数", all: "100,266人", m: "73,241人", f: "27,025人", fr: "27.0%" },
];

// 統計表1。割合は届出歯科医師数（総数・男・女・年齢階級の各計）に対する当サイト計算
const bySexWork = [
  { item: "総数", base: "103,652人", owner: "54,170人（52.3%）", emp: "34,533人（33.3%）", hosp: "11,563人（11.2%）" },
  { item: "男性", base: "75,455人", owner: "48,491人（64.3%）", emp: "17,747人（23.5%）", hosp: "7,003人（9.3%）" },
  { item: "女性", base: "28,197人", owner: "5,679人（20.1%）", emp: "16,786人（59.5%）", hosp: "4,560人（16.2%）" },
  { item: "29歳以下", base: "6,043人", owner: "32人（0.5%）", emp: "2,585人（42.8%）", hosp: "3,326人（55.0%）" },
  { item: "30〜39歳", base: "16,578人", owner: "2,280人（13.8%）", emp: "10,107人（61.0%）", hosp: "3,732人（22.5%）" },
  { item: "40〜49歳", base: "20,285人", owner: "9,189人（45.3%）", emp: "8,611人（42.5%）", hosp: "1,901人（9.4%）" },
  { item: "50〜59歳", base: "22,142人", owner: "14,478人（65.4%）", emp: "5,590人（25.2%）", hosp: "1,490人（6.7%）" },
];

// 医療施設調査 表25（常勤換算）÷ 歯科診療所66,818施設
const staff = [
  { job: "歯科医師", n: "101,187.9人", per: "1.51人" },
  { job: "歯科衛生士", n: "134,110.3人", per: "2.01人" },
  { job: "歯科業務補助者", n: "65,233.7人", per: "0.98人" },
  { job: "事務職員", n: "25,459.0人", per: "0.38人" },
  { job: "歯科技工士", n: "8,750.4人", per: "0.13人" },
  { job: "その他（看護師・薬剤師・その他の職員など）", n: "8,879.6人", per: "0.13人" },
  { job: "合計", n: "343,620.9人", per: "5.14人" },
];

export const metadata: Metadata = {
  title: "歯科医師の出会いの機会を統計で確認｜85.6%が診療所勤務、1院の職員は平均5.1人",
  description:
    "令和6年医師・歯科医師・薬剤師統計では、歯科医師103,652人の85.6%が歯科診療所に勤め、女性は27.2%です。歯科診療所1施設あたりの職員は常勤換算で平均5.1人、うち歯科医師は1.5人です。職場の規模と男女・年齢の分布を厚生労働省の統計で整理しています。",
  alternates: { canonical: "/knowledge/shika-ishi/" },
};

const faqs = [
  {
    q: "歯科医師は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計」によると、2024年12月31日現在の届出歯科医師数は103,652人で、男性75,455人（72.8%）、女性28,197人（27.2%）です。前回の2022年から総数は1,615人減りましたが、女性は784人増えています。",
  },
  {
    q: "歯科医師はどこで働いている人が多いですか？",
    a: "同統計では、届出歯科医師の85.6%（88,703人）が診療所に従事しており、病院の従事者は11.2%（11,563人）です。診療所の従事者のうち54,170人は開設者または法人の代表者です。男性は64.3%が診療所の開設者等であるのに対し、女性は59.5%が診療所の勤務者です（当サイトによる計算）。医師では診療所の従事者は32.1%で、歯科医師は診療所で働く人の割合が大きく異なります。",
  },
  {
    q: "歯科診療所の職員は何人くらいですか？",
    a: "厚生労働省「令和5(2023)年医療施設調査」から当サイトが計算すると、歯科診療所66,818施設の常勤換算従事者数の合計は343,620.9人で、1施設あたり平均5.14人です。職種別では歯科医師1.51人、歯科衛生士2.01人、歯科業務補助者0.98人などです。平均値のため、診療所によって規模は異なります。",
  },
  {
    q: "歯科医師の未婚率はわかりますか？",
    a: "当サイトで確認した範囲では、歯科医師だけの未婚率を計算できる公表統計は見つかりませんでした。総務省「令和４年就業構造基本調査」第25表では、歯科医師は薬剤師・歯科衛生士などと合わせた「その他の保健医療従事者」に含まれます。この区分全体の30代の未婚率は男性31.8%、女性31.1%ですが、歯科医師の値ではない点にご注意ください。",
  },
  {
    q: "歯科医師は出会いが少ないのですか？",
    a: "統計で確認できるのは、歯科医師の多くが職員数の少ない歯科診療所で働いていることまでです。職場の人数が少ないことが出会いの機会にどの程度影響するかは、公表統計からは判断できません。職場以外での出会い方の選択肢として、結婚相談所の医療職向けプランや料金は医療従事者のページで紹介しています。",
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
  headline: "歯科医師の出会いの機会を統計で確認｜勤務先の85.6%は診療所、1院あたりの職員数と男女・年齢の分布",
  description:
    "令和6年医師・歯科医師・薬剤師統計の歯科医師数・女性の割合・年齢階級・診療所の開設者と勤務者の内訳と、令和5年医療施設調査の歯科診療所1施設あたりの職員数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shika-ishi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "歯科医師の出会いと婚活", item: "https://mu-su-bi-ba.com/knowledge/shika-ishi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C] whitespace-nowrap";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[7rem]";
const link = "text-[#A08447] underline";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeShikaIshi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "歯科医師の出会いと婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          歯科医師の出会いと婚活｜勤務先の85.6%は診療所、1院あたりの職員数と男女・年齢の分布
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計」「令和5(2023)年医療施設調査」を同日に確認。割合と1施設あたりの人数は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />歯科医師の多くは、職員数の少ない歯科診療所で働いています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>届出歯科医師数は<strong>103,652人</strong>で、女性は28,197人（27.2%）です。29歳以下では女性が48.8%を占めます（2024年12月31日現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>届出歯科医師の<strong>85.6%が診療所</strong>に従事しています。医師（32.1%）と比べて、診療所で働く人の割合が大きくなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>歯科診療所1施設あたりの職員は常勤換算で<strong>平均5.14人</strong>、うち歯科医師は1.51人、歯科衛生士は2.01人です（2023年10月1日現在、当サイト計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>男性は64.3%が診療所の開設者または法人の代表者、女性は59.5%が診療所の勤務者で、男女で働き方の構成が異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>歯科医師だけの未婚率を計算できる公表統計は、当サイトでは確認できませんでした。職場の規模が出会いにどう影響するかも、統計からは判断できません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">歯科医師の人数と男女の内訳（2024年12月31日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の「医師・歯科医師・薬剤師統計」は、歯科医師法にもとづいて2年ごとに届け出られた内容を集計した統計です。最新の令和6年の結果と、前回の令和4年を比べたものが下表です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>2024年</th><th className={th}>構成割合</th><th className={th}>2022年</th><th className={th}>増減</th></tr></thead>
                <tbody>
                  {total.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.item}</td><td className={td}>{r.n24}</td><td className={td}>{r.r24}</td><td className={td}>{r.n22}</td><td className={td}>{r.diff}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              総数は2年間で1,615人減りましたが、男性が2,399人減った一方で女性は784人増えています。人口10万人あたりの歯科医師数は83.7人です。医師（347,772人）の人数や男女比は<Link href="/knowledge/ishi/" className={link}>医者（医師）との婚活</Link>のページに掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_DENT_PDF} {...ext}>厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」2 歯科医師 表9 施設・業務の種別にみた歯科医師数</a>、<a href={MHLW_R6_URL} {...ext}>同 統計の概要</a>（各年12月31日現在、{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢階級別・男女別の歯科医師数（病院・診療所に従事する歯科医師）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              医療施設（病院・診療所）に従事する歯科医師100,266人の年齢階級別・男女別の人数です。女性の割合は統計に掲載された性別の構成割合です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.age}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級別では60〜69歳が22,970人で最も多く、30〜39歳は16,119人です。女性の割合は年齢階級が低いほど高く、30〜39歳では39.2%、29歳以下では48.8%とほぼ半数です。医師の30〜39歳の女性の割合（31.9%）より高い水準です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_DENT_PDF} {...ext}>同 表10 性、年齢階級別にみた医療施設に従事する歯科医師数</a>（2024年12月31日現在、{CHECKED}確認）。医師の値は同概況の表2（<Link href="/knowledge/ishi/" className="underline">医師のページ</Link>と同じ値）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">勤務先の内訳：診療所の開設者と勤務者、病院</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同統計の統計表1には、男女別・年齢階級別に、主に従事している施設・業務の種別が掲載されています。届出歯科医師数を分母として、診療所の開設者（法人の代表者を含む）、診療所の勤務者、病院の従事者の割合を当サイトで計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>届出歯科医師数</th><th className={th}>診療所の開設者等</th><th className={th}>診療所の勤務者</th><th className={th}>病院の従事者</th></tr></thead>
                <tbody>
                  {bySexWork.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.item}</td><td className={td}>{r.base}</td><td className={td}>{r.owner}</td><td className={td}>{r.emp}</td><td className={td}>{r.hosp}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              29歳以下では55.0%が病院（うち医育機関附属の病院が2,955人）に従事していますが、30〜39歳では61.0%が診療所の勤務者になり、40〜49歳では45.3%、50〜59歳では65.4%が診療所の開設者等です。年齢が上がるにつれて、大学病院などから診療所の勤務、開設へと働く場所が移る構成になっています。
            </p>
            <p>
              男女別では、男性の64.3%が診療所の開設者等であるのに対し、女性の開設者等は20.1%で、59.5%が診療所の勤務者です。なお、医師では診療所の従事者は32.1%、病院の従事者は63.1%であり、歯科医師（診療所85.6%・病院11.2%）とは勤務先の構成が大きく異なります。施設の種別の平均年齢は、医育機関附属の病院が36.8歳、それ以外の病院が46.5歳、診療所が55.2歳です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_TABLE} {...ext}>同 統計表1 医師・歯科医師数、構成割合及び平均年齢，性・年齢階級、施設・業務の種別（Excel）</a>、<a href={MHLW_R6_DENT_PDF} {...ext}>同 概況 表11</a>（2024年12月31日現在、{CHECKED}確認）。割合は当サイトによる計算。医師の値は同概況の表1。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">歯科診療所の数と1施設あたりの職員数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の「医療施設調査」によると、2023年10月1日現在で活動中の歯科診療所は66,818施設で、前年から937施設減少しています。開設者別では「個人」が49,522施設（74.1%）を占めます。職種別の常勤換算従事者数を施設数で割ると、1施設あたりの職員数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>常勤換算従事者数（全国）</th><th className={th}>1施設あたり</th></tr></thead>
                <tbody>
                  {staff.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.n}</td><td className={td}>{r.per}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              歯科診療所の職員は平均で約5人、そのうち歯科医師は約1.5人です。常勤の歯科医師（実人員）は84,283人で、1施設あたりでは1.26人です。統計から分かるのは平均的な職場の人数までであり、職員の男女構成や年齢構成、職場の人数が交際の機会にどの程度影響するかは、この調査からは分かりません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IRYOSD_PDF} {...ext}>厚生労働省「令和5(2023)年医療施設(静態・動態)調査・病院報告の概況」医療施設調査 結果の概要（表3・表25）</a>、<a href={IRYOSD_URL} {...ext}>同 概況の一覧</a>（2023年10月1日現在、{CHECKED}確認）。1施設あたりの人数は常勤換算従事者数÷66,818施設による当サイトの計算で、「その他」は表25の歯科診療所の医師・薬剤師・看護師・准看護師・その他の職員の合計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">歯科医師の未婚率について（公表統計で確認できる範囲）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省の「令和４年就業構造基本調査」第25表は職業別に未婚の人数を公表していますが、保健医療の職業は「医師」「看護師（准看護師を含む）」「その他の保健医療従事者」の3区分で、歯科医師は「その他の保健医療従事者」に含まれます。この区分には薬剤師・歯科衛生士・理学療法士なども含まれるため、歯科医師だけの未婚率は計算できません。
            </p>
            <p>
              参考として、「その他の保健医療従事者」全体の30代の未婚率は男性31.8%、女性31.1%で、有業者全体（男性41.1%・女性35.3%）を下回ります（2022年10月1日現在、当サイト計算）。ただし歯科医師の値ではありません。区分ごとの比較は<Link href="/knowledge/iryou-jujisha/" className={link}>医療従事者の未婚率と医療職向けの割引</Link>のページに掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={T25_URL} {...ext}>総務省統計局「令和４年就業構造基本調査」全国編 第25表（e-Stat）</a>（2026年12月27日確認）。未婚率は「うち未婚」÷「総数」による当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の歯科医師向けプラン</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが2026年12月27日に確認した範囲では、エクセレンス青山の「ドクターコース」が対象を男性の医師・歯科医師としており、入会金が110,000円から66,000円になります（審査あり）。ほかの医療職向けプランや、24社の公式サイトで確認した割引の有無は<Link href="/knowledge/iryou-jujisha/" className={link}>医療従事者のページ</Link>にまとめています。
            </p>
            <p>
              歯科医師との出会いを希望される場合や、ご自身が歯科医師として入会される場合は、無料相談の際に、歯科医師の会員がどの程度いるか、職業や資格をどのような書類で確認しているかを質問されることをおすすめします。料金の比較は<Link href="/compare/" className={link}>24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li><strong>歯科医師だけの未婚率</strong>：就業構造基本調査では「その他の保健医療従事者」にまとめられています。令和2年国勢調査の抽出詳細集計も、職業は中分類「保健医療従事者」までです。</li>
            <li><strong>歯科診療所の職員の男女構成</strong>：医療施設調査の概況（表25）の職種別従事者数には男女の内訳が掲載されておらず、当サイトでは確認できませんでした。</li>
            <li><strong>歯科診療所の休診日・診療時間の全国集計</strong>：当サイトでは公表統計を確認できませんでした。</li>
            <li><strong>結婚相談所の会員に占める歯科医師の人数</strong>：各社の会員構成は公表されていないため、当サイトでは確認できていません。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/iryou-jujisha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医療従事者の未婚率と医療職向けの割引</Link>
            <Link href="/knowledge/yakuzaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">薬剤師の婚活</Link>
            <Link href="/knowledge/kenshui/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研修医の婚活</Link>
            <Link href="/knowledge/heijitsu-yasumi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">平日休みの人の婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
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

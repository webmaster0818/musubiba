import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AgencyIndex from "@/components/AgencyIndex";

export const metadata: Metadata = {
  title: "横浜・神奈川の結婚相談所一覧【約140件調査・Google口コミ実データ】エリア別に比較",
  description:
    "横浜・神奈川の実在する結婚相談所約140件を、Googleマップの実データ（2026年8月20日取得）にもとづいて調査し、横浜駅・関内・川崎・武蔵小杉・藤沢など主要エリア別に掲載しています。式場・ジュエリー店等の別業態は、業種データにより除外しています。口コミ3件以上の相談所は、詳細ページも掲載しています。",
  alternates: { canonical: "https://mu-su-bi-ba.com/area/yokohama/" },
};

export default function AreaPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumb items={[{ name: "横浜・神奈川の結婚相談所" }]} />
      <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] mt-4 mb-4">横浜・神奈川の結婚相談所一覧【約140件調査・Google口コミ実データ】</h1>
      <AgencyIndex pref="kanagawa" prefName="神奈川" />
      <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-xl p-5 text-sm mt-4">
        <p className="font-medium text-[#A08447] mb-2 tracking-wider">はじめての方へ</p>
        <p className="text-[#2C2C2C]/70 leading-relaxed mb-2">
          結婚相談所は「無料相談→入会(独身証明書等)→お見合い→交際→成婚退会」の流れで進み、費用は入会時・毎月・成婚退会時の3つの時点で発生するのが一般的です。
        </p>
        <p>
          <Link href="/knowledge/flow/" className="text-[#A08447] underline">→ 入会から成婚までの流れ</Link>
          <span className="mx-2 text-gray-300">|</span>
          <Link href="/knowledge/cost/" className="text-[#A08447] underline">→ 料金相場の考え方</Link>
          <span className="mx-2 text-gray-300">|</span>
          <Link href="/compare/" className="text-[#A08447] underline">→ 大手の比較</Link>
          <span className="mx-2 text-gray-300">|</span>
          <Link href="/knowledge/omiai-basho-yokohama/" className="text-[#A08447] underline">→ 横浜でお見合いをする場所</Link>
        </p>
      </div>
    </main>
  );
}

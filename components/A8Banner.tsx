// アフィリエイトバナー(施主支給・審査通過分)。A8(2026-07-31)+felmat(2026-08-03: sunmarie/partner-agent/ibj-members)。
// AFF_*は支給コードのバイト厳密一致(改変禁止)。文言・計測タグ(1x1 img)を変更しないこと。
// 表示は広告(PR)表記つきの枠で包む。装飾はラッパー側のみ。

const ADS: Record<string, { label: string; html: string }> = {
  hero: {
    label: "ヒーローマリッジ",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+G69YEQ+4HMW+NTZCH" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www25.a8.net/svt/bgt?aid=260731177978&wid=001&eno=01&mid=s00000020948004003000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4B8DGP+G69YEQ+4HMW+NTZCH" alt="">`,
  },
  tulip: {
    label: "ブライダルチューリップ",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+G82982+32P0+626XT" rel="nofollow">
<img border="0" width="336" height="280" alt="" src="https://www27.a8.net/svt/bgt?aid=260731177981&wid=001&eno=01&mid=s00000014346001018000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4B8DGP+G82982+32P0+626XT" alt="">`,
  },
  wellsma: {
    label: "ウェルスマ",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+FYJWDM+5BUE+5Z6WX" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=260731177965&wid=028&eno=01&mid=s00000024863001004000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4B8DGP+FYJWDM+5BUE+5Z6WX" alt="">`,
  },
  nacodo: {
    label: "naco-do（ナコード）",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+G994FM+4HHW+63OY9" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=260731177983&wid=001&eno=01&mid=s00000020930001025000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4B8DGP+G994FM+4HHW+63OY9" alt="">`,
  },
  excellence: {
    label: "エクセレンス青山",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GCTQ2A+VO0+C465T" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www26.a8.net/svt/bgt?aid=260731177989&wid=001&eno=01&mid=s00000004104002035000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4B8DGP+GCTQ2A+VO0+C465T" alt="">`,
  },
  sunmarie: {
    label: "サンマリエ",
    html: `<a href="https://t.felmat.net/fmcl?ak=N4707F.1.T84894Q.Z1361712" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/N4707F.T84894Q.Z1361712" width="300" height="250" alt="" border="0" /></a>`,
  },
  "partner-agent": {
    label: "パートナーエージェント",
    html: `<a href="https://t.felmat.net/fmcl?ak=L20406.1.R50563Q.Z1361712" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/L20406.R50563Q.Z1361712" width="300" height="250" alt="" border="0" /></a>`,
  },
  "ibj-members": {
    label: "IBJメンバーズ",
    html: `<a href="https://t.felmat.net/fmcl?ak=T4375L.1.T84236V.Z1361712" target="_blank" rel="nofollow noopener"><img src="https://t.felmat.net/fmimg/T4375L.T84236V.Z1361712" width="300" height="250" alt="" border="0" /></a>`,
  },
  "tulip-men": {
    label: "ブライダルチューリップ（男性向け）",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GB1F8Y+32P0+HWAG1" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www26.a8.net/svt/bgt?aid=260731177986&wid=001&eno=01&mid=s00000014346003006000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4B8DGP+GB1F8Y+32P0+HWAG1" alt="">`,
  },
  folli: {
    label: "フォリパートナー",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GDFQI2+4NUS+5ZMCH" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=260731177990&wid=028&eno=01&mid=s00000021754001006000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4B8DGP+GDFQI2+4NUS+5ZMCH" alt="">`,
  },
  pitto: {
    label: "P!っと縁結び",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GAFZN6+5UBE+5YZ75" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=260731177985&wid=001&eno=01&mid=s00000027257001003000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4B8DGP+GAFZN6+5UBE+5YZ75" alt="">`,
  },
  bellroad: {
    label: "ベルロード縁結びサポート",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+G7GTMA+4MPE+61C2P" rel="nofollow">
<img border="0" width="300" height="250" alt="" src="https://www22.a8.net/svt/bgt?aid=260731177980&wid=001&eno=01&mid=s00000021605001014000&mc=1"></a>
<img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4B8DGP+G7GTMA+4MPE+61C2P" alt="">`,
  },
  // 2026-12-02 追加（提携済み・未設置分。支給コードそのまま・改変禁止）
  minaoshi: {
    label: "結婚相談所見直しの窓口",
    html: `<a href="https://t.felmat.net/fmcl?ak=P122171.1.71689615.Z1361712" target="_blank" rel="nofollow noopener">【60分無料相談】全国200社以上の取材実績【結婚相談所見直しの窓口】</a><img src="https://t.felmat.net/fmimp/P122171.71689615.Z1361712" width="1" height="1" alt="" style="border:none;" />`,
  },
  hajimete: {
    label: "結婚相談所はじめての窓口",
    html: `<a href="https://t.felmat.net/fmcl?ak=T12218O.1.K168963D.Z1361712" target="_blank" rel="nofollow noopener">【相談料0円】全国200社以上を取材した専門家が相談所選びをサポート【結婚相談所はじめての窓口】</a><img src="https://t.felmat.net/fmimp/T12218O.K168963D.Z1361712" width="1" height="1" alt="" style="border:none;" />`,
  },
  marriagepro: {
    label: "マリッジプロ",
    html: `<a href="https://t.felmat.net/fmcl?ak=F70598.1.31135212.Z1361712" target="_blank" rel="nofollow noopener">直問い合わせフォーム</a><img src="https://t.felmat.net/fmimp/F70598.31135212.Z1361712" width="1" height="1" alt="" style="border:none;" />`,
  },
  enkonkatsu: {
    label: "エン婚活エージェント",
    html: `<a href="https://t.felmat.net/fmcl?ak=J3044N.1.V59485Q.Z1361712" target="_blank" rel="nofollow noopener">結婚相談所をもっと始めやすく、もっと便利に。結婚相談所ならエン婚活エージェント</a><img src="https://t.felmat.net/fmimp/J3044N.V59485Q.Z1361712" width="1" height="1" alt="" style="border:none;" />`,
  },
  happycomecome: {
    label: "ハッピーカムカム",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GBNFOQ+40G0+5YJRM" rel="nofollow">【ハッピーカムカム】</a> <img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4B8DGP+GBNFOQ+40G0+5YJRM" alt="">`,
  },
  komochikon: {
    label: "子持ち婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GFTGX6+3LOM+1HL85U" rel="nofollow">子連れ・子持ち・シングルマザー・シングルファザー・離婚歴有り・バツイチ男女専門の結婚相談所・お見合い・婚活サービスは【子持ち婚】</a> <img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4B8DGP+GFTGX6+3LOM+1HL85U" alt="">`,
  },
  rkon: {
    label: "R婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+46MUI+3LOM+NTRMQ" rel="nofollow">【R婚】</a> <img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4B8DGQ+46MUI+3LOM+NTRMQ" alt="">`,
  },
  hikakunet: {
    label: "結婚相談所比較ネット",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+G5P3MY+1PJA+2BFWFM" rel="nofollow">簡単3STEP！お取り寄せ登録完了までたった2分</a> <img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4B8DGP+G5P3MY+1PJA+2BFWFM" alt="">`,
  },
  // 2026-12-02 追加 saburo-2（提携済み・未設置分。支給コードそのまま・改変禁止）
  mirayu: {
    label: "みらいゆ結婚相談所",
    html: `<a href="https://t.felmat.net/fmcl?ak=R12190C.1.L168562M.Z1361712" target="_blank" rel="nofollow noopener">月額5,000円から始めるタイパ・コスパ重視の婚活【みらいゆ結婚相談所】</a><img src="https://t.felmat.net/fmimp/R12190C.L168562M.Z1361712" width="1" height="1" alt="" style="border:none;" />`,
  },
  smaread: {
    label: "スマリード",
    html: `<a href="https://t.felmat.net/fmcl?ak=J112188.1.2154485Q.Z1361712" target="_blank" rel="nofollow noopener">面談参加率70%！成約率驚異の50%越えのオンライン婚活サービス【スマリード】</a><img src="https://t.felmat.net/fmimp/J112188.2154485Q.Z1361712" width="1" height="1" alt="" style="border:none;" />`,
  },
  inakakon: {
    label: "田舎婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+6KD9M+3LOM+1NJRXE" rel="nofollow">【田舎婚】</a> <img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4B8DGQ+6KD9M+3LOM+1NJRXE" alt="">`,
  },
  purekon: {
    label: "ピュア婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GF81BE+3LOM+1BMW42" rel="nofollow">恋愛経験が少ない男女専門の結婚相談所・お見合い・婚活サービスは【ピュア婚】</a> <img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4B8DGP+GF81BE+3LOM+1BMW42" alt="">`,
  },
  // 2026-12-04 追加 saburo-2（A8 s00000002032021・12/2発行コード。支給コードそのまま・改変禁止）
  ibjmatching: {
    label: "IBJ Matching（PARTY☆PARTY）",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+D44X6+FOG+3H5BCY" rel="nofollow">結婚活動を真剣に考えるあなたへ素敵な出会いを贈ります！</a> <img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=4B8DGQ+D44X6+FOG+3H5BCY" alt="">`,
  },
  // 2026-12-14 追加 saburo-2（make_page：A8 承認済み9件。text_link_code をそのまま・改変禁止）
  osakekon: {
    label: "お酒婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GEMLPM+3LOM+15OK2A" rel="nofollow">【お酒婚】お酒好き男女専門の結婚相談所・お見合い・婚活サービス</a> <img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4B8DGP+GEMLPM+3LOM+15OK2A" alt="">`,
  },
  petkon: {
    label: "ペット婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+4S2GA+3LOM+ZQFQA" rel="nofollow">【ペット婚】</a> <img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4B8DGQ+4S2GA+3LOM+ZQFQA" alt="">`,
  },
  celebkon: {
    label: "セレブ婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGP+GE163U+3LOM+TRVYQ" rel="nofollow">医師・経営者・会社役員・投資家・金融マン・商社マンなど<br>年収1000万円以上のハイクラス男性/ハイスペック男性専門の結婚相談所・お見合い・婚活サービス【セレブ婚】</a> <img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4B8DGP+GE163U+3LOM+TRVYQ" alt="">`,
  },
  otakon: {
    label: "ヲタ婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+5YXNU+3LOM+BZ8OY" rel="nofollow">一緒にアニメ・ゲームを楽しめるパートナーを探すなら【ヲタ婚】</a> <img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4B8DGQ+5YXNU+3LOM+BZ8OY" alt="">`,
  },
  pochakon: {
    label: "ぽちゃ婚",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+5DI22+3LOM+5YJRM" rel="nofollow">【ぽちゃ婚】</a> <img border="0" width="1" height="1" src="https://www16.a8.net/0.gif?a8mat=4B8DGQ+5DI22+3LOM+5YJRM" alt="">`,
  },
  hakuikon: {
    label: "白衣コン（ブライダルチューリップ）",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+9JJAI+32P0+BWVTE" rel="nofollow">看護師のための結婚相談所サービス【白衣コン】</a> <img border="0" width="1" height="1" src="https://www10.a8.net/0.gif?a8mat=4B8DGQ+9JJAI+32P0+BWVTE" alt="">`,
  },
  photojoy: {
    label: "Photojoy",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+BBU3U+4HMW+5YJRM" rel="nofollow">Photojoy</a> <img border="0" width="1" height="1" src="https://www18.a8.net/0.gif?a8mat=4B8DGQ+BBU3U+4HMW+5YJRM" alt="">`,
  },
  angel: {
    label: "エンジェル",
    html: `<A HREF="https://px.a8.net/svt/ejp?a8mat=4B8DGQ+8Y3OQ+2M6+HWPVM" rel="nofollow">日経・朝日でも紹介！老舗の婚活サイトで、20万人が受けた性格分析を無料体験！</A> <img border="0" width="1" height="1" src="https://www14.a8.net/0.gif?a8mat=4B8DGQ+8Y3OQ+2M6+HWPVM" alt="">`,
  },
  ensports: {
    label: "エンスポーツ（ENSPORTS）",
    html: `<a href="https://px.a8.net/svt/ejp?a8mat=4B650J+3X4BZE+5LUY+5YJRM" rel="nofollow">エンスポーツ</a> <img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4B650J+3X4BZE+5LUY+5YJRM" alt="">`,
  },
};

export default function A8Banner({ ad }: { ad: keyof typeof ADS | string }) {
  const item = ADS[ad as string];
  if (!item) return null;
  return (
    <div className="my-8 text-center">
      <p className="text-[10px] tracking-widest text-gray-400 mb-2">PR（{item.label}・提携広告）</p>
      <div className="inline-block [&_img]:max-w-full [&_img]:h-auto" dangerouslySetInnerHTML={{ __html: item.html }} />
    </div>
  );
}

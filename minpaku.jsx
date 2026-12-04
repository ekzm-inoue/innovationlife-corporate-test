// ============================================================
// Innovation Life — Minpaku page (/minpaku/)
// 民泊業者の方へ（2026-11 構成変更版）
//
// 原稿：kaguraku_minpaku_lp_copy.md（コピーライターのリライト案）
// CTA は「お問い合わせする」→ 既存のお問い合わせフォームに統一している。
//
// 表示の切り替え：<body class="is-min"> で data-phase="later" のブロックが消える
// （現在 later は S7 だけ）。
// 「要確認」のコメントは公開前に消す。
// ============================================================

const MP_CONTACT = 'contact-corporate.html';

// 主 CTA：既存のお問い合わせフォームへ誘導する
function MpMainCta() {
  return (
    <a className="il-btn il-btn--primary il-btn--lg" href={MP_CONTACT}>
      お問い合わせする
      <span className="il-arrow"></span>
    </a>
  );
}

// 仮の画像枠（写真は後で差し替える）
function MpPhoto({ ratio, alt }) {
  return (
    <div className="il-mp2-ph" style={{ aspectRatio: ratio }} role="img" aria-label={alt}>
      <span>写真（差し替え予定）</span>
    </div>
  );
}

const MINPAKU = {
  problems: [
    { label: '宿泊定員', t: 'グループ予約を取りこぼしている', b: '家族や友人同士の旅行に対応したいけれど、今のベッド数では希望人数を受け入れられない。' },
    { label: 'スペース', t: 'ベッドを増やすと、部屋が狭くなる', b: '宿泊定員は増やしたい。でも、荷物を広げる場所や、ゲストがくつろげるスペースも確保したい。' },
    { label: '競合との差別化', t: '価格以外の魅力で選ばれたい', b: '周辺に似たような宿泊施設が多く、予約サイトの写真でも客室の魅力が伝わりにくい。' },
  ],
  features: [
    {
      no: '01', label: '物件に合わせたサイズ提案',
      img: 'assets/mp2_point1.jpg', alt: '梁と柱のある客室に、すき間なく収まったバンクベッドのイメージ',
      t: ['梁や柱のある部屋にも、', '無駄の少ないベッドスペースを。'],
      b: '既製品では収まりにくい間取りも、寸法や天井の高さ、梁・柱の位置に合わせて検討。部屋に合わせて1mm単位でつくるオーダーバンクベッドで、限られたスペースを有効に使えるレイアウトをご提案します。',
    },
    {
      no: '02', label: '宿泊定員アップ',
      img: 'assets/mp2_point2.jpg', alt: 'バンクベッドのある客室で、家族4人がくつろぐイメージ',
      t: ['床面積はそのままに、', '家族やグループも泊まれる部屋へ。'],
      b: '上下の空間を活用するバンクベッドなら、ベッドを横に並べるだけでは難しいレイアウトも検討できます。荷物置き場や生活動線にも配慮しながら、宿泊定員を見直すことで、これまで受け入れられなかったゲスト層の獲得を目指します。',
    },
    {
      no: '03', label: '客室の印象アップ',
      img: 'assets/mp2_point3.jpg', alt: '緑のアクセントウォールに木製バンクベッド2台を並べた、統一感のある客室のイメージ',
      t: ['ただ寝るためのベッドから、', '泊まりたくなる客室の主役へ。'],
      b: 'ベッドは客室の印象を左右する大きな家具のひとつ。素材や色合い、周囲の家具とのバランスまで考えることで、予約サイトの写真でも魅力が伝わる、統一感のある空間を目指します。',
    },
    {
      no: '04', label: '設計・導入サポート',
      img: 'assets/mp2_point4.jpg', alt: '担当者が図面と画面を使って、バンクベッドの導入を提案している打ち合わせのイメージ',
      t: ['家具選びに悩む時間を、', '民泊運営に向き合う時間へ。'],
      b: '物件の条件整理からバンクベッドのご提案、設置に向けた調整まで。家具と空間づくりの専門家がサポートし、オーナーさまの準備の負担を軽減します。',
    },
  ],
  proposal: [
    { no: '01', label: '現状の把握', t: '今の客室を見直す', b: '間取りや写真、現在の宿泊定員から、空間の使い方と課題を整理します。' },
    { no: '02', label: 'レイアウト提案', t: '泊まれる人数を検討する', b: 'バンクベッドや家具の配置を見直し、快適性を保ちながら宿泊定員を増やせるか検討します。' },
    { no: '03', label: 'インテリア提案', t: '泊まりたくなる空間を考える', b: 'ターゲットとなるゲストに合わせて、家具や色・素材をコーディネート。写真でも魅力が伝わる空間を目指します。' },
    { no: '04', label: '導入計画', t: 'ご予算に合わせて導入を検討する', b: '必要な家具と導入費用の目安を整理し、どこから取り組むかをご相談いただけます。' },
  ],
  // プラン名は 12/1 の3分プレゼン資料に合わせる
  plans: [
    { label: 'バンクベッドオンリー', t: '今の部屋を活かして、宿泊定員を見直したい方へ。', b: 'バンクベッドの導入を中心に、物件に合わせたサイズや配置をご提案。既存のインテリアを活かした部分的なリニューアルにもおすすめです。部屋に合わせてつくるオーダーバンクベッドを、1台からご注文いただけます。' },
    { label: 'バンクベッド＋空間プロデュース', t: '客室全体の魅力を高めたい方へ。', b: 'バンクベッドを起点に、テーブルやソファ、収納、照明・カーテン・小物まで、客室全体の家具とインテリアをトータルでご提案。コンセプトに沿った統一感のある空間づくりをサポートします。' },
  ],
  quality: [
    { label: '安全性', t: '安全に使えることを大切に', b: '宿泊施設での利用を想定し、ベッドの仕様や配置、周囲の動線など、安全性に配慮した家具選びを行います。' },
    { label: '運営のしやすさ', t: '日々の清掃や管理にも配慮', b: '家具の配置や仕様を検討する際には、清掃やベッドメイキングのしやすさなど、運営する側の使い勝手も大切にします。' },
    { label: 'アフターサポート', t: '導入後のお困りごともご相談ください', b: '家具の使い方や入れ替え、客室の見直しなど、導入後もご相談いただける関係を目指します。' },
  ],
  flow: [
    { num: 'STEP 01', label: 'お問い合わせ・診断', t: '物件の状況をお聞かせください', b: '間取りや写真、宿泊定員、ご予算などをもとに、現状のお悩みやご要望をお伺いします。' },
    { num: 'STEP 02', label: 'ご提案・お見積もり', t: '物件に合ったプランをご提案', b: 'バンクベッドや家具の配置、インテリアの方向性を検討し、ご要望に合わせたプランと費用をご案内します。' },
    { num: 'STEP 03', label: 'ご注文・導入', t: 'ご納得いただいたプランで導入へ', b: '内容と費用をご確認いただいたうえで、家具の手配や導入に向けた準備を進めます。' },
  ],
  strengths: [
    { label: '家具の知識', t: '家具の特性を踏まえた提案', b: 'サイズや素材、デザインだけでなく、実際の使い方を考慮して、宿泊施設に適した家具を検討します。' },
    { label: '空間コーディネート', t: '客室全体で魅力をつくる', b: '一つひとつの家具を個別に選ぶのではなく、色・素材・配置のバランスを考え、統一感のある客室を目指します。' },
    { label: '課題に合わせた提案', t: '物件ごとの悩みに向き合う', b: '間取りも、宿泊定員も、想定するゲストも施設によって異なります。物件の条件や運営方針を踏まえ、ご提案します。' },
    { label: '導入のサポート', t: '家具と空間の相談をまとめて', b: 'バンクベッドから客室全体の家具まで、相談先をひとつにまとめることで、オーナーさまの準備をサポートします。' },
  ],
  // FAQ（2026-12-04 確定：1台から可／全国対応。北海道・沖縄・離島は別途見積もり）
  faq: [
    {
      q: 'バンクベッドは1台からでも注文できますか？',
      a: 'はい、1台からご注文いただけます。1室だけの導入から、複数の客室・物件への一括導入まで、施設の規模やご要望に合わせてご提案します。',
    },
    {
      q: 'どのエリアの物件に対応していますか？',
      a: '全国の民泊施設・物件に対応しております。エリアを問わず、お気軽にご相談ください。',
      note: '※北海道・沖縄・離島については、別途お見積もりとなります。',
    },
    {
      q: '費用はどのくらいかかりますか？',
      a: '物件の広さや間取り、導入する台数、プランの内容によって異なります。間取り図や客室の写真をお送りいただければ、物件に合わせてお見積もりいたします。',
    },
    {
      q: 'すでに運営している施設でも相談できますか？',
      a: 'はい、ご相談いただけます。新規開業に向けた客室づくりはもちろん、運営中の施設の家具の入れ替えや、宿泊定員の見直しを含むリニューアルもご提案します。',
    },
    {
      q: '梁や柱がある部屋や、天井が低い部屋でも設置できますか？',
      a: '寸法や天井の高さ、梁・柱の位置を確認したうえで、物件に合わせたバンクベッドを検討します。お部屋の条件によっては、ご希望に沿えない場合もありますので、まずは間取り図や写真をもとにご相談ください。',
    },
    {
      q: 'バンクベッド以外の家具もまとめて頼めますか？',
      a: 'はい、可能です。「バンクベッド＋空間プロデュース」プランでは、バンクベッドを起点に、テーブルやソファ、収納、照明・カーテン・小物まで、客室全体をトータルでご提案します。',
    },
    {
      q: '相談するときは、何を用意すればよいですか？',
      a: '物件の間取り図、客室の写真、現在または希望の宿泊定員、ご予算の目安があるとスムーズです。すべて揃っていなくても、まずはお気軽にご相談ください。',
    },
  ],
};

// ---------- S1 FIRST VIEW ----------
function MinpakuHero() {
  return (
    <section id="s1" className="il-k2-hero">
      <div className="il-container il-k2-hero__inner">
        <div className="il-k2-hero__copy">
          <p className="il-eyebrow">民泊オーナー・宿泊施設運営事業者の皆さまへ</p>
          <h1 className="il-k2-hero__title il-mp2-h1">
            <span>今の広さで、もっと泊まれる。</span><span>もっと選ばれる民泊へ。</span>
          </h1>
          <p className="il-k2-hero__lead">バンクベッドから始める、民泊のトータルインテリア提案。</p>
          <p className="il-k2-hero__sub">
            限られた客室でも、家具の選び方や配置を変えることで、受け入れられるゲストの幅は広がります。
          </p>
          <p className="il-k2-hero__sub">
            カグラクは、物件に合わせたバンクベッドのご提案から、家具選定・レイアウト・インテリアコーディネートまで、民泊の客室づくりをトータルでサポートします。
          </p>
          <div className="il-k2-cta-row">
            <MpMainCta />
          </div>
        </div>
        <div className="il-k2-hero__media">
          {/* 生成画像（GPT Image）。原本：民泊業者向け施策/2026-11-26/生成画像/mv-minpaku.png */}
          <div
            className="il-k2-hero__photo"
            role="img"
            aria-label="バンクベッド2台とソファ、ローテーブルをそろえた客室コーディネートのイメージ"
            style={{ backgroundImage: 'url(assets/mp2_hero.jpg)', backgroundPosition: '62% center' }}
          ></div>
          <p className="il-mp2-cap">バンクベッドを活用した客室コーディネートイメージ</p>
        </div>
      </div>
    </section>
  );
}

function MinpakuBreadcrumb() {
  return (
    <div className="il-breadcrumb">
      <div className="il-container">
        <a href="index.html">HOME</a>
        <span>／</span>
        <a href="index.html#services">サービス</a>
        <span>／</span>
        民泊業者の方へ
      </div>
    </div>
  );
}

// セクション見出し：小見出し（en＋ja）と、見出し（PC のみ行ごとに改行）
function MpHead({ en, ja, lines, keepLines, children }) {
  return (
    <div className="il-section-head">
      <p className="il-eyebrow" style={{ justifyContent: 'center' }}>
        {en}{en && ja ? '｜' : ''}{ja}
      </p>
      <h2 className="il-h-section">
        {lines.map((l, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br className="il-mp2-br-pc" />}
            {/* keepLines：スマホでも行の途中で折り返さない */}
            {keepLines ? <span style={{ display: 'inline-block' }}>{l}</span> : l}
          </React.Fragment>
        ))}
      </h2>
      {children}
    </div>
  );
}

function MpCard({ c }) {
  return (
    <div className="il-s-worry">
      {c.label && <span className="il-mp2-feature-label">{c.label}</span>}
      <h3 className="il-s-worry__title">{c.t}</h3>
      <p className="il-s-worry__body">{c.b}</p>
    </div>
  );
}

function MpCards({ items, className = '' }) {
  return (
    <div className={`il-mp2-cards ${className}`}>
      {items.map((c, i) => <MpCard key={i} c={c} />)}
    </div>
  );
}

// ---------- S2 PROBLEM ----------
function MinpakuProblem() {
  return (
    <section id="s2" className="il-section il-section--paper">
      <div className="il-container">
        <MpHead ja="こんなお悩みはありませんか？" lines={['「大人4人」で検索したとき、', 'あなたの民泊は候補に入っていますか？']} />
        <MpCards items={MINPAKU.problems} />
        <p className="il-s-bridge">
          部屋を広げなくても、宿泊の可能性は広げられる。<br />
          カグラクは、家具と空間づくりからその方法をご提案します。
        </p>
        <div className="il-k2-cta-row il-k2-cta-row--center">
          <MpMainCta />
        </div>
      </div>
    </section>
  );
}

// ---------- S3 BUNK BED ----------
// 従来の FEATURE と同じ形：写真と「見出し＋文章」の2カラムを、左右交互に4つ並べる
function MinpakuSolution() {
  return (
    <section id="s3" className="il-section">
      {/* 要確認：バンクベッドのオーダー製作・寸法調整・設置対応の範囲（コピー案 §11） */}
      <div className="il-container">
        <MpHead en="BUNK BED" ja="空間を有効活用する" lines={['泊まれる人数も、過ごしやすさも。', '物件に合わせたバンクベッド。']}>
          <p className="il-mp2-note il-mp2-note--center"><span className="il-mp2-feature-label">1台から導入可能</span></p>
        </MpHead>
        {MINPAKU.features.map((f, i) => (
          <div key={f.no} className={`il-feature ${i % 2 === 1 ? 'il-feature--reverse' : ''}`}>
            {/* 生成画像（GPT Image）。原本：民泊業者向け施策/2026-11-26/生成画像 */}
            <div className="il-feature__media" role="img" aria-label={f.alt} style={{ backgroundImage: `url(${f.img})` }}>
              <span className="il-mp2-media-note">※イメージ画像です</span>
            </div>
            <div className="il-feature__body">
              <p className="il-feature__eyebrow">POINT {f.no}</p>
              <h3 className="il-feature__title">{f.t[0]}<br />{f.t[1]}</h3>
              <p>{f.b}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---------- S4 PROPOSAL ----------
function MinpakuProposal() {
  return (
    <section id="s4" className="il-section il-section--paper">
      {/* 要確認：「定員アップ診断」の正式名称・申込条件・料金・成果物（コピー案 §11） */}
      <div className="il-container">
        <MpHead en="PROPOSAL" ja="民泊の客室づくり" lines={['ご提案するのは、ベッドだけではありません。', '予約につながる客室づくりです。']} />
        <p className="il-mp2-lead">
          物件の広さや間取り、想定するゲスト、ご予算を踏まえ、<br className="il-mp2-br-pc" />宿泊定員と居心地の両面から客室の可能性を考えます。
        </p>
        <div className="il-flow il-mp2-flow">
          {MINPAKU.proposal.map((s) => (
            <div key={s.no} className="il-flow-step">
              <span className="il-flow-step__num">{s.no}</span>
              <span className="il-mp2-feature-label">{s.label}</span>
              <h3 className="il-flow-step__title">{s.t}</h3>
              <p className="il-flow-step__body">{s.b}</p>
            </div>
          ))}
        </div>
        <p className="il-mp2-note il-mp2-note--center">
          新規開業はもちろん、すでに運営している民泊施設の客室リニューアルにもご相談いただけます。
        </p>
        <div className="il-k2-inset-note il-mp2-inset">
          <strong>定員を増やすだけが、正解ではありません。</strong>
          ゲストが快適に過ごせること、オーナーさまが運営しやすいこと。その両方を考えながら、客室づくりをご提案します。
        </div>
        <p className="il-mp2-lead il-mp2-lead--after">
          あなたの物件で、どんな客室づくりができるか。まずはご相談ください。
        </p>
        <div className="il-k2-cta-row il-k2-cta-row--center il-mp2-cta-after">
          <MpMainCta />
        </div>
      </div>
    </section>
  );
}

// ---------- S5 PLAN ----------
function MinpakuPlan() {
  return (
    <section id="s5" className="il-section">
      {/* 要確認：2つのプランの正式名称・内容・価格・対応範囲（コピー案 §11） */}
      <div className="il-container">
        <MpHead en="PLAN" ja="選べるサポート" lines={['ベッドの見直しから、客室まるごとまで。', '選べる2つのプラン。']} />
        <MpCards items={MINPAKU.plans} className="il-mp2-cards--2" />
        <p className="il-mp2-note il-mp2-note--center">
          どちらのプランが適しているか分からない場合も、物件の状況をお聞かせください。
        </p>
        <div className="il-k2-cta-row il-k2-cta-row--center il-mp2-cta-after">
          <MpMainCta />
        </div>
      </div>
    </section>
  );
}

// ---------- S6 SUPPORT ----------
// 2つの入口（開業前・運営中）から、共通のトータルサポートへ合流させる構成。
// 原稿・レイアウト：kaguraku_minpaku_support_design_instruction.md（案1）
const MP_ICONS = {
  open: ['M3 11l9-7 9 7v9H3z', 'M12 12v5M9.5 14.5h5'],
  renew: ['M3 11l9-7 9 7v9H3z', 'M15.3 14.6a3.4 3.4 0 1 1-1-2.6', 'M15.6 10.4v2h-2'],
  bed: ['M4 4v16M20 4v16', 'M4 9h16M4 16h16', 'M4 6.5h4M4 13.5h4', 'M14.5 9v7M17.5 9v7M14.5 11.5h3M14.5 14h3'],
  sofa: ['M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3', 'M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4H3z', 'M6 17v2M18 17v2'],
  plan: ['M4 4h16v16H4z', 'M4 11h7M11 4v4M11 14v6M15 11h5'],
  check: ['M7 4h10a1 1 0 0 1 1 1v15H6V5a1 1 0 0 1 1-1z', 'M9 9l1.2 1.2L12.5 8M9 14l1.2 1.2L12.5 13', 'M14.5 9.5H16M14.5 14.5H16'],
};

// 装飾用の線画アイコン（すべて同じ線幅）
function MpIcon({ name }) {
  return (
    <svg className="il-mp2-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {MP_ICONS[name].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

const MP_SUPPORT = {
  audiences: [
    { icon: 'open', label: 'これから開業される方', t: 'ゼロからの客室づくり', b: '客室のコンセプトづくりから家具選び、レイアウトまで。新規開業に向けた空間づくりをサポートします。', extra: '床・壁のリフォームもご相談いただけます' },
    { icon: 'renew', label: 'すでに運営されている方', t: '今ある客室をもっと魅力的に', b: '家具の入れ替えや宿泊定員の見直し、客室のリニューアルまで。今ある物件の魅力を引き出すご提案をします。', extra: '長期空室時のメンテナンスや、ゲスト入れ替え時の清掃もご相談いただけます' },
  ],
  services: [
    { icon: 'bed', t: 'オーダーバンクベッド・家具製造', b: '物件の広さや宿泊定員に合わせて、1mm単位でサイズを決めて製作します。デザインや配置もあわせてご提案します。' },
    { icon: 'sofa', t: '家具・インテリアの提案', b: '4FULグループの自社製造に加えて、500社以上の取引先から家具・カーテン・照明を調達。客室全体の使いやすさと統一感を考えてご提案します。' },
    { icon: 'plan', t: 'レイアウト・コーディネート', b: 'ゲストの過ごしやすさや運営時の使い勝手に配慮し、空間全体をコーディネートします。' },
    { icon: 'check', t: '導入に向けたサポート', b: '家具の導入に必要な準備や調整をお手伝いし、客室づくりをサポートします。' },
  ],
};

function MinpakuSupport() {
  return (
    <section id="s6" className="il-section il-section--paper">
      {/* 要確認：掲載したサービス範囲が、実際の提供範囲と合っているか（デザイン指示書 §7） */}
      <div className="il-container">
        <MpHead en="SUPPORT" ja="客室づくりのパートナー" lines={['開業前も、開業後も。', '客室づくりはカグラクに。']} />
        <div className="il-mp2-sup">
          <ul className="il-mp2-sup__audiences">
            {MP_SUPPORT.audiences.map((a) => (
              <li key={a.label} className="il-mp2-sup__audience">
                <MpIcon name={a.icon} />
                <p className="il-mp2-sup__label">{a.label}</p>
                <h3 className="il-mp2-sup__title">{a.t}</h3>
                <p className="il-mp2-sup__body">{a.b}</p>
                <p className="il-mp2-note"><span className="il-mp2-feature-label">{a.extra}</span></p>
              </li>
            ))}
          </ul>

          {/* PC：2枚のカードから中央へ合流する線。SP：補足文と下向き矢印 */}
          <div className="il-mp2-sup__connector" aria-hidden="true"><span></span></div>
          <p className="il-mp2-sup__bridge">どちらの方もご相談いただけます</p>

          <div className="il-mp2-sup__services">
            <p className="il-mp2-sup__services-label">カグラクのトータルサポート</p>
            <h3 className="il-mp2-sup__services-title">家具も、空間も、まとめて相談。</h3>
            <ul className="il-mp2-sup__grid">
              {MP_SUPPORT.services.map((s) => (
                <li key={s.t} className="il-mp2-sup__service">
                  <MpIcon name={s.icon} />
                  <div>
                    <h4 className="il-mp2-sup__service-title">{s.t}</h4>
                    <p className="il-mp2-sup__body">{s.b}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- S7 QUALITY（セクション全体が later） ----------
function MinpakuQuality() {
  return (
    <section id="s7" className="il-section" data-phase="later">
      {/* 要確認：安全基準への適合、耐荷重・転落防止仕様、導入後の対応範囲（コピー案 §11） */}
      <div className="il-container">
        <MpHead en="QUALITY" ja="大切にしていること" lines={['ゲストにも、オーナーさまにも。', '安心して使える客室づくりを。']} />
        <MpCards items={MINPAKU.quality} />
      </div>
    </section>
  );
}

// ---------- S8 FLOW ----------
function MinpakuFlow() {
  return (
    <section id="s8" className="il-section il-section--paper">
      <div className="il-container">
        <MpHead en="FLOW" ja="ご利用の流れ" lines={['まずは物件のご相談から。', 'ご提案・導入までの3ステップ。']} />
        <div className="il-flow il-mp2-flow">
          {MINPAKU.flow.map((s) => (
            <div key={s.num} className="il-flow-step">
              <span className="il-flow-step__num">{s.num}</span>
              <span className="il-mp2-feature-label">{s.label}</span>
              <h3 className="il-flow-step__title">{s.t}</h3>
              <p className="il-flow-step__body">{s.b}</p>
            </div>
          ))}
        </div>
        <div className="il-k2-inset-note il-mp2-inset">
          <strong>ご相談時にあるとスムーズなもの</strong>
          物件の間取り図・客室の写真・現在または希望の宿泊定員・ご予算の目安。すべて揃っていなくても、まずはご相談ください。
        </div>
        <div className="il-k2-cta-row il-k2-cta-row--center">
          <MpMainCta />
        </div>
      </div>
    </section>
  );
}

// ---------- S9 ABOUT US ----------
function MinpakuAbout() {
  return (
    <section id="s9" className="il-section">
      {/* 要確認：グループ各社の名称・役割は現行のグループ図に準拠（コピー案 §11） */}
      <div className="il-container">
        <div className="il-group__head">
          <p className="il-group__eyebrow">ABOUT US｜私たちについて</p>
          <h2 className="il-group__title">
            家具を知り、空間を知る。<br />
            4FULは客室づくりの<em>スペシャリスト集団</em>です。
          </h2>
        </div>
        {/* company.html「BUSINESS」と同じ図 */}
        <div className="il-group__diagram">
          <img
            src="assets/business_diagram.webp"
            alt="4FULグループの事業構造図：DtoC事業（FURneTURE・SESAME）、4FUL（家具の製造・卸売）、プラットフォーム事業（FAITH・カグラク）"
            style={{ display: 'block', width: '100%', maxWidth: 1080, height: 'auto', margin: '0 auto', gridColumn: '1 / -1', justifySelf: 'center' }}
          />
        </div>
        <p className="il-mp2-lead il-mp2-lead--after">
          家具とインテリアに関わるグループの知見を活かし、<br className="il-mp2-br-pc" />民泊オーナーさまの空間づくりをサポートします。
        </p>

        <h3 className="il-mp2-subhead">家具を選ぶだけではできない、<br className="il-mp2-br-pc" />カグラクならではの客室づくり。</h3>
        <div className="il-s-worries il-mp2-strengths">
          {MINPAKU.strengths.map((c, i) => <MpCard key={i} c={c} />)}
        </div>
      </div>
    </section>
  );
}

// ---------- S10 FAQ ----------
// faq.html と同じ部品・同じ開閉の動き
function MinpakuFAQ() {
  const [open, setOpen] = React.useState(-1);
  return (
    <section id="s10" className="il-section">
      <div className="il-container">
        <MpHead en="FAQ" ja="よくあるご質問" lines={['ご相談の前に、', 'よくいただくご質問。']} keepLines />
        <div className="il-narrow" style={{ maxWidth: 980 }}>
          <div className="il-faq il-faq--paper">
            {MINPAKU.faq.map((f, i) => (
              <div key={i} className={`il-faq-item ${i === open ? 'is-open' : ''}`}>
                <button
                  className="il-faq-q"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={i === open}
                >
                  <span className="il-faq-q__num">Q{i + 1}.</span>
                  <span className="il-faq-q__text">{f.q}</span>
                  <span className="il-faq-toggle"></span>
                </button>
                <div className="il-faq-a">
                  <div className="il-faq-a-inner">
                    {f.a}
                    {f.note && <span className="il-mp2-faq-note">{f.note}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- S11 CONTACT ----------
function MinpakuContact() {
  return (
    <section id="s11" className="il-section il-section--paper">
      <div className="il-container">
        <MpHead en="CONTACT" lines={['まずはお気軽にお問い合わせください。']} />
        <p className="il-mp2-lead">
          「もう少し多くのゲストを受け入れたい」「今の客室をもっと魅力的にしたい」<br className="il-mp2-br-pc" />「開業に向けて家具をまとめて相談したい」。<br />
          そんなお悩みを、カグラクにお聞かせください。
        </p>
        <div className="il-k2-cta-row il-k2-cta-row--center il-mp2-cta-after">
          <MpMainCta />
        </div>

        {/* 資料ダウンロード（リンク先は後で入れる。それまで hidden） */}
        <div className="il-download" hidden>
          <a className="il-download__btn" href="#s11">資料ダウンロード</a>
        </div>
      </div>
    </section>
  );
}

function MinpakuPage() {
  return (
    <>
      <ILHeader />
      <MinpakuHero />
      <MinpakuBreadcrumb />
      <MinpakuProblem />
      <MinpakuSolution />
      <MinpakuProposal />
      <MinpakuPlan />
      <MinpakuSupport />
      <MinpakuQuality />
      <MinpakuFlow />
      <MinpakuAbout />
      <MinpakuFAQ />
      <MinpakuContact />
      <ILFooter />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<MinpakuPage />);

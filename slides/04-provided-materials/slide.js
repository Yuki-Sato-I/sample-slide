addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue-outline">MATERIALS</span>
    <h2>参加者への配布物</h2>
  </div>
  <div class="slide-body">
  <div class="card-grid" style="grid-template-columns:repeat(3,1fr);">
    <div class="card">
      <div class="card-icon card-icon-gray" style="font-weight:900;font-size:1rem;">M+</div>
      <h3>プロジェクト基本情報</h3>
      <div class="card-file">CLAUDE.md</div>
      <p class="text-muted text-sm">AIアシスタント向けのプロジェクト概要定義ファイル。開発コマンド・技術スタック・プロファイル情報を記述。</p>
    </div>
    <div class="card">
      <div class="card-icon card-icon-blue">&#128196;</div>
      <h3>ドメインモデル定義</h3>
      <div class="card-file">docs/domainModel.md / docs/domains/*.md</div>
      <p class="text-muted text-sm">4つの集約（Shop, CoffeeBean, Taste, CoffeeListGroup）の構造とMermaidクラス図。</p>
    </div>
    <div class="card">
      <div class="card-icon card-icon-green">&lt;/&gt;</div>
      <h3>ドメインモデル実装</h3>
      <div class="card-file">common/.../domain/model/**</div>
      <p class="text-muted text-sm">Kotlin data classによる集約・エンティティ・値オブジェクト。不変条件はinit blockで保証。</p>
    </div>
  </div>
  <div class="card-grid mt-16" style="grid-template-columns:repeat(3,1fr);">
    <div class="card">
      <div class="card-icon card-icon-orange">&#128203;</div>
      <h3>API仕様書</h3>
      <div class="card-file">docs/api-specs/*.md</div>
      <p class="text-muted text-sm">実装対象の2つのAPIのリクエスト/レスポンス仕様、テーブル結合パターンを定義。</p>
    </div>
    <div class="card">
      <div class="card-icon card-icon-purple">&#128451;</div>
      <h3>データ環境</h3>
      <div class="card-file">infrastructure/db/schema.sql<br>infrastructure/db/local-data.sql</div>
      <p class="text-muted text-sm">MySQL 8.4のDDL（8テーブル）と、日本語の初期投入データ（店舗3件・珈琲豆6件等）。</p>
    </div>
    <div class="card">
      <div class="card-icon card-icon-red">&#128218;</div>
      <h3>システムコンテキスト</h3>
      <div class="card-file">docs/systemContext.md<br>docs/usecases.md</div>
      <p class="text-muted text-sm">システム境界の定義とCSサイドのユースケース一覧（3件）。</p>
    </div>
  </div>
  <div class="blockquote mt-24" style="border-left-color:#2563eb;background:#eff6ff;">
    <strong>&#9432; 利用方針: 小さく始めて育てる</strong><br>
    <span class="text-sm text-muted">最初から完璧な規約を用意するのではなく、<strong>まず最小限で着手</strong>します。ワークショップ中の「観察」フェーズを経て、AIの挙動に合わせて規約を徐々に拡充。</span>
  </div>
  </div>
`);

addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue-outline">PREREQUISITES</span>
    <h2>事前準備してもらっているもの</h2>
  </div>
  <div class="slide-body">
  <div class="card-grid" style="grid-template-columns:repeat(3,1fr);">
    <div class="card">
      <div class="card-icon card-icon-blue">&#128187;</div>
      <h3>Docker</h3>
      <div class="card-file">docker compose up -d</div>
    </div>
    <div class="card">
      <div class="card-icon card-icon-purple">&#129302;</div>
      <h3>Claude Code / Cursor</h3>
      <div class="card-file">AIコーディングツール</div>
    </div>
    <div class="card">
      <div class="card-icon card-icon-green">&#9881;</div>
      <h3>mise</h3>
      <div class="card-file">mise install</div>
    </div>
  </div>
  <div class="blockquote mt-24" style="border-left-color:#2563eb;background:#eff6ff;">
    <strong>&#9432; セットアップ手順:</strong> リポジトリを clone → <code>mise install</code> → <code>docker compose up -d</code> → 準備完了
  </div>
  </div>
`);

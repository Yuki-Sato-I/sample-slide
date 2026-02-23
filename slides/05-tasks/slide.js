addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue-outline">TASKS</span>
    <h2>ワークショップの課題</h2>
  </div>
  <div class="slide-body">
  <p class="text-muted mb-24">2つのAPI実装を通じて、コンテキスト拡充の効果を体験する</p>
  <div class="two-col">
    <div class="col">
      <div class="card" style="border-top:4px solid #2563eb;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="badge badge-blue">API 1</span>
          <h3 style="margin:0;">GET /api/coffee-list-groups/{id}</h3>
        </div>
        <p class="text-sm text-muted mb-16">珈琲リストグループ詳細＋含まれる珈琲豆一覧を返す</p>
        <div class="blockquote" style="background:#f9fafb;">
          まずAIに自由に書かせる。<br>最小限のコンテキストでの「素の出力」を観察するフェーズ。
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card" style="border-top:4px solid #ea8b2f;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="badge badge-orange">API 2</span>
          <h3 style="margin:0;">GET /api/shops/{shopId}</h3>
        </div>
        <p class="text-sm text-muted mb-16">店舗詳細＋所属する珈琲豆一覧（画像・テイスト含む）を返す</p>
        <div class="blockquote blockquote-green" style="background:#f0fdf4;">
          コンテキスト改善後に実装。<br>Step 1〜3の学びを反映した状態での品質差を実感する。
        </div>
        <div class="mt-16">
          <div class="check-item"><span class="check-icon">&#10004;</span><div><div class="check-title">期待する変化</div><div class="check-desc">規約準拠・パターン統一・テスト充実</div></div></div>
        </div>
      </div>
    </div>
  </div>
  <p class="text-muted text-sm mt-24">※ 各APIの詳細な要件（リクエスト/レスポンス仕様・テーブル結合パターン）は配布物の <code>docs/api-specs/</code> を参照してください</p>
  <div class="info-box info-box-blue mt-16" style="text-align:center;">
    <strong>同じAIでも、コンテキスト次第で出力品質が大きく変わる</strong>
  </div>
  </div>
`);

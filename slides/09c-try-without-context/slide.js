addSlide(`
  <div class="slide-header">
    <span class="badge badge-red">TRY</span>
    <h2>コンテキスト資産をすべて捨てて実装する（時間があれば）</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col">
      <h3><span class="section-icon">&#127988;</span> 狙い</h3>
      <div class="blockquote mb-16">
        コンテキスト資産（コード以外）をすべて除去した状態で同じAPIを実装させ、<br>
        「資産がある時」との差を体感する。
      </div>
      <p class="text-muted text-sm mb-16">※ コンテキストの有無でどれだけ差が出るかを逆方向から検証するフェーズ</p>

      <div style="background:#fee2e2;border:1px solid #fca5a5;border-radius:8px;padding:12px 16px;margin-bottom:24px;">
        <p class="text-sm" style="margin:0;"><span style="color:#dc2626;font-weight:700;">&#9888; 注意:</span> context clear + 以下を一時的に除去してから実行</p>
      </div>

      <h3><span class="section-icon">&#128465;</span> 除去するもの</h3>
      <div class="card">
        <div class="warn-item"><span class="warn-icon" style="color:#dc2626;">&#10005;</span><div><div class="warn-title">CLAUDE.md の規約記述</div><div class="warn-desc">開発コマンド等の最低限だけ残す</div></div></div>
        <div class="warn-item"><span class="warn-icon" style="color:#dc2626;">&#10005;</span><div><div class="warn-title">docs/architecture/*.md</div><div class="warn-desc">Step 3 で作った設計規約ドキュメント</div></div></div>
        <div class="warn-item"><span class="warn-icon" style="color:#dc2626;">&#10005;</span><div><div class="warn-title">ArchUnit テスト</div><div class="warn-desc">Step 4 で作ったガードレール</div></div></div>
      </div>
    </div>
    <div class="col">
      <h3><span class="section-icon">&#128270;</span> 観察ポイント</h3>
      <div class="card mb-24" style="border-left:4px solid #dc2626;">
        <div class="blockquote blockquote-red" style="background:#fef2f2;">
          前のTRYと比べて、出力品質はどう変わったか？
        </div>
        <p class="text-sm text-muted" style="margin:12px 0 0;">
          コンテキスト資産がAIの出力にどれだけ影響しているかを、差分として実感する。
        </p>
      </div>

      <p class="text-sm text-muted mb-16">&#9432; 今回のサンプルでは参照できる既存コードが1つしかないため、劇的な差が出ない可能性もあります。実際のプロジェクトではコンテキスト資産の量に比例して差が顕著になります。</p>

      <div class="info-box-dark" style="width:100%;">
        <div class="label">TAKEAWAY</div>
        <p style="font-size:1.1rem;font-weight:700;color:#fff;margin-bottom:8px;">
          コードだけでは伝わらない
        </p>
        <p style="color:#9ca3af;font-size:0.9rem;margin:0;">
          既存コードを読めばある程度は模倣できる。<br>
          しかし「なぜそうするのか」「何を禁止するのか」は<br>
          ドキュメントとテストでしか伝えられない。
        </p>
      </div>
    </div>
  </div>
  </div>
`);

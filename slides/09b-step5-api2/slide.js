addSlide(`
  <div class="slide-header">
    <span class="badge badge-orange">TRY</span>
    <h2>API 2 を実装してみる</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col">
      <h3><span class="section-icon">&#127988;</span> 狙い</h3>
      <div class="blockquote mb-16">
        Step 1〜4で育てたコンテキスト資産が、実際にAIの出力品質を変えるかを体験する。
      </div>
      <p class="text-muted text-sm mb-16">※ API 1 との品質差を観察し、コンテキスト拡充の効果を実感するフェーズ</p>
      <div style="background:#fff7ed;border:1px solid #fdba74;border-radius:8px;padding:12px 16px;margin-bottom:24px;">
        <p class="text-sm" style="margin:0;"><span style="color:#ea8b2f;font-weight:700;">&#9888; 注意:</span> 実装前に <strong>context clear</strong> するのを忘れずに。API 1 の会話履歴が残っていると正確な比較ができません。</p>
      </div>

      <h3><span class="section-icon">&gt;_</span> プロンプト例</h3>
      <div class="chat-box">
        <div class="chat-header">&#127760; User Input</div>
        <div class="chat-body">
          <div class="chat-user">
            <div class="chat-avatar">&#128100;</div>
            <div class="chat-bubble">
              以下の仕様に従って、APIを実装してください。<br>
              わからないことがあったら予測で決めるのではなく質問をしてください。
              <div class="chat-code">docs/api-specs/get-shop-detail.md の内容を貼り付け</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <h3><span class="section-icon">&#128270;</span> 比較ポイント</h3>
      <div class="card mb-16" style="border-left:4px solid #2563eb;">
        <div class="blockquote" style="border-left-color:#2563eb;background:#f9fafb;">
          自分の想定通りの実装コードになっているか？
        </div>
        <p class="text-sm text-muted" style="margin:12px 0 0;">API 1 の時に感じた「惜しい」ポイントが、コンテキスト拡充によって解消されているかを確認する。</p>
      </div>
      <div class="info-box info-box-green">
        <strong>同じプロンプトでも、コンテキスト資産があれば出力が変わる</strong>
      </div>
    </div>
  </div>
  </div>
`);

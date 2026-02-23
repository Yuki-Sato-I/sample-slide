addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue">STEP 2</span>
    <h2>修正し、標準実装にも反映する</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col">
      <h3><span class="section-icon">&#9881;</span> 狙い</h3>
      <div class="blockquote mb-16">
        単発の修正で終わらせず、再現性のある「型（パターン）」に昇華する。
      </div>
      <p class="text-muted text-sm mb-24">※ ここでの指示が、将来のAIの自律性を決定づける</p>

      <h3><span class="section-icon">&gt;_</span> プロンプト例</h3>
      <div class="chat-box">
        <div class="chat-header">&#9999; User Instruction</div>
        <div class="chat-body">
          <div class="chat-user">
            <div class="chat-avatar">&#128100;</div>
            <div class="chat-bubble">
              <ul style="margin:0 0 8px 16px;font-size:0.9rem;">
                <li>ControllerのOpenAPIドキュメントは充実させてください。exampleなど。</li>
                <li>application/query/coffeebeansではなく、application/query直下とresult classはapplication/query/resultの配下においてください</li>
                <li>MyBatisでグルーピングするの見づらいからkotlinで行ってください</li>
              </ul>
              <div style="background:#fee2e2;border:1px solid #fca5a5;border-radius:6px;padding:10px 14px;margin-top:12px;font-size:0.88rem;">
                <span class="chat-highlight">&#10071; あなたが次回以降実装するときに間違えないように標準実装ドキュメントにも反映してください</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <h3><span class="section-icon">&#128200;</span> アクションの比較</h3>
      <div class="action-compare mb-24">
        <div class="action-title" style="margin-bottom:12px;font-size:1rem;">修正指示の出し方</div>
        <div class="action-item">
          <span class="action-icon" style="color:#dc2626;">&#10005;</span>
          <div>
            <div class="action-title" style="color:#dc2626;">「直して」だけ言う</div>
            <div class="action-desc">一回限りの場当たり的な対応。<br>次回のタスクで同じミスを繰り返す。</div>
          </div>
        </div>
        <div class="action-item">
          <span class="action-icon" style="color:#16a34a;">&#10004;</span>
          <div>
            <div class="action-title" style="color:#16a34a;">「標準実装に反映して」を加える</div>
            <div class="action-desc">規約ドキュメントやサンプルコードが育つ。<br>コンテキスト資産として蓄積される。</div>
          </div>
        </div>
      </div>
      <div class="cta-box cta-green">
        <div class="cta-label">IMPORTANT</div>
        <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:8px;">
          <span class="pill" style="font-size:0.95rem;padding:8px 16px;">修正指示</span>
          <span style="color:#86efac;font-size:1.2rem;">+</span>
          <span class="pill" style="font-size:0.95rem;padding:8px 16px;">反映指示</span>
        </div>
        <div class="cta-main">&rarr; 資産化</div>
        <div class="cta-sub">常にこのセットで伝える癖をつける</div>
      </div>
    </div>
  </div>
  </div>
`);

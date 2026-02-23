addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue">STEP 1</span>
    <h2>まず実装させてみる</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col">
      <h3><span class="section-icon">&#127988;</span> 狙い</h3>
      <div class="blockquote mb-16">
        初回実装であえてAIに自由に書かせ、「惜しい」ポイントを可視化する。<br>
        AIが知っていること・知らないことを見極める。
      </div>
      <p class="text-muted text-sm mb-24">※ 最初から完璧を求めず、改善の種（題材）を収集するフェーズ</p>

      <h3><span class="section-icon">&gt;_</span> プロンプト例</h3>
      <div class="chat-box">
        <div class="chat-header">&#127760; User Input</div>
        <div class="chat-body">
          <div class="chat-user">
            <div class="chat-avatar">&#128100;</div>
            <div class="chat-bubble">
              これから選択できる豆リストを返却するAPIを作成します。わからないことがあったら予測で決めるのではなく質問をしてください<br><br>
              <ul style="margin:4px 0 4px 16px;font-size:0.9rem;">
                <li>CQRS</li>
                <li>依存性逆転</li>
                <li>DDD</li>
              </ul>
              の設計パターンを守るようにしてください<br><br>
              リクエストボディは含まれず<br>
              <code>/api/coffee-list-groups/{coffeeListGroupId}</code><br>
              で取得できます
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <h3><span class="section-icon">&#128270;</span> 観察ポイント（例）</h3>
      <div class="checkpoint mt-8">
        <span class="checkpoint-badge"><span class="tag tag-orange">CHECKPOINT</span></span>
        <div class="checkpoint-title">AIが出すコードの「惜しいところ」を見つける</div>
        <div class="warn-item"><span class="warn-icon" style="color:#ea8b2f;">&#9888;</span><div><div class="warn-title">OpenAPIのexample不足</div><div class="warn-desc">ドキュメントとして機能しない記述になっていないか？</div></div></div>
        <div class="warn-item"><span class="warn-icon" style="color:#ea8b2f;">&#9888;</span><div><div class="warn-title">パッケージ構成の微妙なズレ</div><div class="warn-desc">既存の構造に従っているか、勝手に作っていないか？</div></div></div>
        <div class="warn-item"><span class="warn-icon" style="color:#ea8b2f;">&#9888;</span><div><div class="warn-title">実装パターンの逸脱</div><div class="warn-desc">MyBatisの階層マッピングや命名規則が守られているか？</div></div></div>
      </div>
      <div style="text-align:center;color:#c0c4cc;font-size:1.5rem;padding:12px 0;">&#8595;</div>
      <div class="info-box info-box-blue">
        <span class="tag tag-blue" style="margin-bottom:8px;">OUTPUT</span><br>
        <strong>&#128161; 気付きリスト</strong><br>
        <span class="text-sm">（次のステップへの改善要求の種）</span>
      </div>
    </div>
  </div>
  </div>
`);

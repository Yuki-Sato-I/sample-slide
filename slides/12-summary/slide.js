addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue-outline">SUMMARY</span>
    <h2>まとめ</h2>
  </div>
  <div class="slide-body">
  <div class="card-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:24px;">
    <div class="card" style="border-top:3px solid #2563eb;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="badge badge-blue" style="font-size:0.7rem;padding:2px 10px;">STEP 1</span>
        <h3 style="margin:0;">まず実装させてみる</h3>
      </div>
      <p class="text-sm text-muted" style="margin:0;">最小プロンプトでAIに自由に書かせ、「素の出力」の惜しいポイントを観察・収集する。</p>
    </div>
    <div class="card" style="border-top:3px solid #2563eb;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="badge badge-blue" style="font-size:0.7rem;padding:2px 10px;">STEP 2</span>
        <h3 style="margin:0;">修正し、標準に反映</h3>
      </div>
      <p class="text-sm text-muted" style="margin:0;">個別の修正指示に「標準実装にも反映して」を加え、学びを資産として蓄積する。</p>
    </div>
    <div class="card" style="border-top:3px solid #ea8b2f;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="badge badge-orange" style="font-size:0.7rem;padding:2px 10px;">STEP 3</span>
        <h3 style="margin:0;">ドキュメントに分離</h3>
      </div>
      <p class="text-sm text-muted" style="margin:0;">CLAUDE.md → docs/architecture に構造化。設計観点ごとにファイルを分けて参照性を向上。</p>
    </div>
    <div class="card" style="border-top:3px solid #dc2626;">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="badge badge-red" style="font-size:0.7rem;padding:2px 10px;">STEP 4</span>
        <h3 style="margin:0;">テストで自動検証</h3>
      </div>
      <p class="text-sm text-muted" style="margin:0;">ArchUnit でアーキテクチャルールを自動チェック。規約違反をCIで即座に検出・阻止。</p>
    </div>
  </div>
  <div class="info-box-dark" style="max-width:100%;width:100%;">
    <p style="color:#d1d5db;font-size:0.8rem;letter-spacing:0.08em;margin-bottom:8px;">TAKEAWAY</p>
    <p style="font-size:1.3rem;font-weight:700;color:#fff;margin-bottom:4px;">
      <span style="color:#93c5fd;">コンテキストの質</span> が <span style="color:#86efac;">AIの出力品質</span> を決める
    </p>
    <p style="color:#9ca3af;font-size:0.95rem;margin:0;">修正指示 + 反映指示 = 資産化。このサイクルを回し続けよう。</p>
  </div>
  <p class="text-muted mt-24" style="text-align:center;width:100;">Thank you!</p>
  </div>
`);

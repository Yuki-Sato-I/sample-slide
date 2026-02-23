addSlide(`
  <div class="slide-header">
    <h2><span class="section-icon">&#9776;</span> コンテキスト資産の全体像</h2>
  </div>
  <div class="slide-body">
  <div class="two-col" style="gap:40px;">
    <div class="col" style="flex:0 0 400px;">
      <div class="layer-stack">
        <div class="layer-card layer-card-gray">
          <div class="layer-icon card-icon-gray" style="width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:0.8rem;">M+</div>
          <div class="layer-info">
            <div class="layer-title">CLAUDE.md</div>
            <div class="layer-desc">概要とリンク集</div>
          </div>
          <div class="layer-label">LAYER 1</div>
        </div>
        <div class="layer-arrow-down">&#8595;</div>
        <div class="layer-card layer-card-blue">
          <div class="layer-icon card-icon-blue" style="width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;">&#128196;</div>
          <div class="layer-info">
            <div class="layer-title">Architecture Docs</div>
            <div class="layer-desc">設計規約・パターン集</div>
          </div>
          <div class="layer-label">LAYER 2</div>
        </div>
        <div class="layer-arrow-down">&#8595;</div>
        <div class="layer-card layer-card-green">
          <div class="layer-icon card-icon-green" style="width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;">&lt;/&gt;</div>
          <div class="layer-info">
            <div class="layer-title">Standard Impl.</div>
            <div class="layer-desc">標準実装コード (Sample)</div>
          </div>
          <div class="layer-label">LAYER 3</div>
        </div>
        <div class="layer-arrow-down">&#8595;</div>
        <div class="layer-card layer-card-red">
          <div class="layer-icon card-icon-red" style="width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;">&#10004;</div>
          <div class="layer-info">
            <div class="layer-title">ArchUnit Tests</div>
            <div class="layer-desc">自動検証ガードレール</div>
          </div>
          <div class="layer-label">LAYER 4</div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card mb-16" style="border-left:4px solid #d1d5db;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-gray">ENTRY POINT</span>
          <code style="font-size:0.8rem;">CLAUDE.md</code>
        </div>
        <p class="text-sm" style="margin:0;">AIが最初に読む「入り口」。開発コマンド・技術スタック・プロファイル情報を提供し、各ドキュメントへのリンク集として機能する。</p>
      </div>
      <div class="card mb-16" style="border-left:4px solid #93c5fd;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-blue">GUIDELINE</span>
          <code style="font-size:0.8rem;">docs/architecture/*.md</code>
        </div>
        <p class="text-sm" style="margin:0;">言葉による設計規約。「なぜそうするのか」という意図や、Good/Badコード例を含めることで、AIに設計思想を理解させる。</p>
      </div>
      <div class="card mb-16" style="border-left:4px solid #86efac;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-green">REFERENCE</span>
          <code style="font-size:0.8rem;">API 1 の実装コード</code>
        </div>
        <p class="text-sm" style="margin:0;">動く仕様書。具体的なコードがあるとAIの出力のブレが小さくなる。</p>
      </div>
      <div class="card" style="border-left:4px solid #fca5a5;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="tag tag-red">SAFETY NET</span>
          <code style="font-size:0.8rem;">ArchitectureTest.kt</code>
        </div>
        <p class="text-sm" style="margin:0;">最後の砦。ドキュメントやサンプルを見てもAIが規約を破った場合、テストを落とすことで物理的にマージを阻止する。</p>
      </div>
    </div>
  </div>
  </div>
`);

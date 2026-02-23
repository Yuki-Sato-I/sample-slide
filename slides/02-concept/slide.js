addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue-outline">CONCEPT</span>
    <h2>自律化サイクル: 実装 → 観察 → 修正 → 規約化</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col" style="flex:0 0 520px;">
      <div style="position:relative;width:520px;height:520px;">
        <!-- SVG: circle path + clockwise arrows -->
        <svg viewBox="0 0 520 520" style="position:absolute;inset:0;width:100%;height:100%;">
          <defs>
            <marker id="arr" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
              <polygon points="0 0, 10 4, 0 8" fill="#c8ccd0"/>
            </marker>
          </defs>
          <!-- Center circle -->
          <circle cx="260" cy="260" r="65" fill="#f9fafb" stroke="#e5e7eb" stroke-width="1.5"/>
          <!-- Clockwise arcs: 1→2, 2→3, 3→4, 4→1 -->
          <path d="M 325 115 A 175 175 0 0 1 410 200" stroke="#c8ccd0" stroke-width="3" fill="none" marker-end="url(#arr)"/>
          <path d="M 410 325 A 175 175 0 0 1 325 410" stroke="#c8ccd0" stroke-width="3" fill="none" marker-end="url(#arr)"/>
          <path d="M 195 410 A 175 175 0 0 1 110 325" stroke="#c8ccd0" stroke-width="3" fill="none" marker-end="url(#arr)"/>
          <path d="M 110 200 A 175 175 0 0 1 195 115" stroke="#c8ccd0" stroke-width="3" fill="none" marker-end="url(#arr)"/>
        </svg>
        <!-- Center label -->
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;font-size:0.85rem;color:#656d76;line-height:1.4;pointer-events:none;">
          <strong style="font-size:1.05rem;color:#1f2328;display:block;">AI</strong>自律化<br>環境
        </div>
        <!-- Node 1: 実装 (top) -->
        <div style="position:absolute;top:40px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="position:relative;">
            <span style="position:absolute;top:-6px;left:-8px;width:22px;height:22px;border-radius:50%;background:#1f2328;color:#fff;font-size:0.7rem;font-weight:800;display:flex;align-items:center;justify-content:center;z-index:2;">1</span>
            <div style="width:80px;height:80px;border-radius:50%;border:3px solid #2563eb;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#2563eb;">&lt;/&gt;</div>
          </div>
          <div style="font-weight:700;font-size:0.95rem;">実装</div>
          <div style="font-size:0.75rem;color:#656d76;text-align:center;line-height:1.3;">AIにプランを<br>実行させる</div>
        </div>
        <!-- Node 2: 観察 (right) -->
        <div style="position:absolute;top:50%;right:40px;transform:translateY(-20%);display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="position:relative;">
            <span style="position:absolute;top:-6px;left:-8px;width:22px;height:22px;border-radius:50%;background:#1f2328;color:#fff;font-size:0.7rem;font-weight:800;display:flex;align-items:center;justify-content:center;z-index:2;">2</span>
            <div style="width:80px;height:80px;border-radius:50%;border:3px solid #ea8b2f;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#ea8b2f;">&#128269;</div>
          </div>
          <div style="font-weight:700;font-size:0.95rem;">観察</div>
          <div style="font-size:0.75rem;color:#656d76;text-align:center;line-height:1.3;">"惜しい"点を<br>見つける</div>
        </div>
        <!-- Node 3: 修正 (bottom) -->
        <div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="position:relative;">
            <span style="position:absolute;top:-6px;left:-8px;width:22px;height:22px;border-radius:50%;background:#1f2328;color:#fff;font-size:0.7rem;font-weight:800;display:flex;align-items:center;justify-content:center;z-index:2;">3</span>
            <div style="width:80px;height:80px;border-radius:50%;border:3px solid #dc2626;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#dc2626;">&#128295;</div>
          </div>
          <div style="font-weight:700;font-size:0.95rem;">修正</div>
          <div style="font-size:0.75rem;color:#656d76;text-align:center;line-height:1.3;">標準実装への<br>反映を指示</div>
        </div>
        <!-- Node 4: 規約化 (left) -->
        <div style="position:absolute;top:50%;left:40px;transform:translateY(-20%);display:flex;flex-direction:column;align-items:center;gap:4px;">
          <div style="position:relative;">
            <span style="position:absolute;top:-6px;left:-8px;width:22px;height:22px;border-radius:50%;background:#1f2328;color:#fff;font-size:0.7rem;font-weight:800;display:flex;align-items:center;justify-content:center;z-index:2;">4</span>
            <div style="width:80px;height:80px;border-radius:50%;border:3px solid #16a34a;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#16a34a;">&#128190;</div>
          </div>
          <div style="font-weight:700;font-size:0.95rem;">規約化</div>
          <div style="font-size:0.75rem;color:#656d76;text-align:center;line-height:1.3;">ドキュメント &amp;<br>テスト化</div>
        </div>
      </div>
    </div>
    <div class="col">
      <div class="card mb-24" style="border-left:4px solid #2563eb;">
        <h3><span class="section-icon">&#9881;</span> このサイクルの目的</h3>
        <p>単にコードを修正して終わりにするのではなく、AIの出力結果から「惜しい」パターンを発見し、<span class="highlight-yellow">次回以降のミスを未然に防ぐ仕組み</span>（資産）に変換する。</p>
      </div>
      <div class="card" style="border-left:4px solid #16a34a;">
        <h3><span class="section-icon">&#128200;</span> 期待する効果</h3>
        <div class="check-item"><span class="check-icon">&#10004;</span><div><div class="check-title">実装スピード向上と品質平準化</div><div class="check-desc">AIが迷わず「正解」を出せる確率が上がる</div></div></div>
        <div class="check-item"><span class="check-icon">&#10004;</span><div><div class="check-title">暗黙知の形式知化</div><div class="check-desc">個人の脳内ルールをドキュメント・コードへ</div></div></div>
        <div class="check-item"><span class="check-icon">&#10004;</span><div><div class="check-title">自動検証による逸脱の早期検知</div><div class="check-desc">ガードレールを敷き、レビュー負荷を低減</div></div></div>
      </div>
    </div>
  </div>
  </div>
`);

addSlide(`
  <div class="slide-header">
    <span class="badge badge-blue">STEP 3</span>
    <h2>規約をドキュメントに分離する</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col">
      <h3><span class="section-icon">&#127988;</span> 狙い</h3>
      <div class="blockquote mb-16">
        CLAUDE.mdの肥大化を防ぎ、設計観点ごとに参照可能にする。
      </div>
      <p class="text-muted text-sm mb-16">※ 一つの巨大なルールブックではなく、必要な時に必要な箇所だけ読めるリンク集にする。</p>

      <div class="card mb-24" style="border-left:4px solid #2563eb;background:#f9fafb;padding:16px 18px;">
        <p class="text-xs text-muted" style="margin-bottom:6px;">
          <a href="https://code.claude.com/docs/en/best-practices" style="color:#2563eb;text-decoration:none;">Anthropic Best Practices</a> より
        </p>
        <p class="text-sm" style="margin-bottom:8px;font-style:italic;color:#4b5563;">
          "If Claude keeps doing something you don't want despite having a rule against it, the file is probably too long and the rule is getting lost."
        </p>
        <p class="text-sm" style="margin:0;color:#656d76;">
          ルールを書いているのにClaudeが従わない場合、ファイルが長すぎてルールが埋もれている可能性が高い。
        </p>
      </div>

      <div class="card mb-24" style="border-left:4px solid #16a34a;background:#f9fafb;padding:16px 18px;">
        <p class="text-xs text-muted" style="margin-bottom:6px;">
          段階的開示（Progressive Disclosure）
        </p>
        <p class="text-sm" style="margin-bottom:8px;color:#4b5563;">
          設計規約を別ファイルに分割し、CLAUDE.mdには参照リンクだけを書く。<br>
          <strong>Claudeが必要な時だけ自発的に読みに行く</strong>ため、コンテキスト消費を抑えられる。
        </p>
      </div>

      <h3><span class="section-icon">&gt;_</span> プロンプト例</h3>
      <div class="chat-box">
        <div class="chat-header">&#127760; User Input</div>
        <div class="chat-body">
          <div class="chat-user">
            <div class="chat-avatar">&#128100;</div>
            <div class="chat-bubble">
              CLAUDE.mdに実装を書いていくと、だんだん将来的に膨れ上がります。<br><br>
              なので<strong>設計観点ごとにmarkdown</strong>を分けて、CLAUDE.mdにはリンクとして参照するようにしてください。
              <div class="chat-code">配置場所: backend/docs/architecture/
- パッケージ構成
- 実装標準
- テスト方針</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="col">
      <h3><span class="section-icon">&#128193;</span> 成果物の構成</h3>
      <div style="position:relative;">
        <span class="tag tag-gray" style="position:absolute;top:-10px;right:0;">OUTPUT STRUCTURE</span>
      </div>
      <div class="file-tree mt-24">
        <div class="tree-item"><span class="tree-icon" style="color:#4b5563;">M+</span> <strong>CLAUDE.md</strong> <span class="text-muted text-sm">（経量なリンク集）</span></div>
        <div class="tree-item indent-1"><span class="tree-icon">&#128193;</span> docs/</div>
        <div class="tree-item indent-1" style="padding-left:32px;"><span class="tree-icon">&#128196;</span> domainModel.md <span class="text-muted text-xs">（既存）</span></div>
        <div class="tree-item indent-1" style="padding-left:32px;"><span class="tree-icon">&#128194;</span> domains/ <span class="text-muted text-xs">（既存）</span></div>
        <div class="tree-item indent-1" style="padding-left:32px;"><span class="tree-icon">&#128194;</span> <strong style="color:#2563eb;">architecture/</strong> <span class="text-muted text-xs">（新規作成）</span></div>
        <div class="tree-item indent-2" style="padding-left:72px;"><span class="tree-icon" style="color:#2563eb;">M+</span> package-structure.md</div>
        <div class="tree-item indent-2" style="padding-left:72px;"><span class="tree-icon" style="color:#2563eb;">M+</span> controller-conventions.md</div>
        <div class="tree-item indent-2" style="padding-left:72px;"><span class="tree-icon" style="color:#2563eb;">M+</span> mybatis-conventions.md</div>
      </div>
      <div style="text-align:center;color:#c0c4cc;font-size:1.5rem;padding:16px 0;">&#8595;</div>
      <div class="info-box info-box-green">
        <span class="tag tag-green" style="margin-bottom:8px;">EFFECT</span><br>
        <strong>&#128260; 発見→反映→参照のループ短縮</strong><br>
        <span class="text-sm">AIが必要なコンテキストだけを読み込める</span>
      </div>
    </div>
  </div>
  </div>
`);

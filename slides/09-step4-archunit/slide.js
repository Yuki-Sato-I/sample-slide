addSlide(`
  <div class="slide-header">
    <span class="badge badge-red">STEP 4</span>
    <h2>ガードレールを張る</h2>
  </div>
  <div class="slide-body">
  <div class="two-col">
    <div class="col">
      <h3><span class="section-icon">&#9881;</span> 狙い</h3>
      <div class="blockquote blockquote-red mb-16">
        ドキュメントの「お願い」を、テストコードによる「自動検証」に昇格させる。
      </div>
      <p class="text-muted text-sm mb-24">※ AIが規約を逸脱した瞬間に、テストが落ちる環境を作る。</p>

      <h3><span class="section-icon">&#128295;</span> ルール例と実装</h3>
      <div class="code-block-wrap">
        <div class="code-block-header">ArchitectureTest.kt</div>
        <div class="code-block"><span class="cmt">// 1. レイヤ依存関係の順守</span>
classes().that().resideInAPackage(<span class="str">"..domain.."</span>)
    .should().onlyDependOnClassesThat()
    .resideInAnyPackage(<span class="str">"java.."</span>, <span class="str">"..domain.."</span>)

<span class="cmt">// 2. 循環依存の禁止</span>
slices().matching(<span class="str">"com.mametosho.(*)..\"</span>)
    .should().beFreeOfCycles()

<span class="cmt">// 3. 禁止された記法（例: !!演算子）</span>
<span class="red">noClasses()</span>.should().callMethod(<span class="str">"kotlin.jvm.internal.Intrinsics"</span>,
<span class="str">"checkNotNull"</span>)</div>
      </div>
    </div>
    <div class="col">
      <h3><span class="section-icon">&#9776;</span> 進め方と効果</h3>
      <div class="automated-check mb-16">
        <span class="check-badge"><span class="tag tag-red">AUTOMATED CHECK</span></span>
        <div class="checkpoint-title mt-8">規約違反を物理的に防ぐ</div>
        <div class="numbered-item"><span class="num num-blue">1</span><div><div class="check-title">ルールを標準実装ドキュメントに明記</div><div class="check-desc">AIに「これは禁止事項」と認識させる</div></div></div>
        <div class="numbered-item"><span class="num num-blue">2</span><div><div class="check-title">ArchUnitテストを追加しCIに組み込む</div><div class="check-desc">実装→テスト実行→失敗→AIが修正、のループ</div></div></div>
      </div>
      <div class="card mb-16">
        <div class="rule-item"><span class="rule-icon" style="color:#dc2626;">&#9940;</span><span class="rule-text">non null assertion (!!) 禁止</span></div>
        <div class="rule-item"><span class="rule-icon" style="color:#ea8b2f;">&#9776;</span><span class="rule-text">レイヤー依存関係の順守</span></div>
        <div class="rule-item"><span class="rule-icon" style="color:#7c3aed;">&#128260;</span><span class="rule-text">パッケージ循環依存の禁止</span></div>
      </div>
      <div class="info-box info-box-red">
        <span class="tag tag-red" style="margin-bottom:8px;">RESULT</span><br>
        <strong>&#10004; 逸脱の早期検知・自動修正</strong><br>
        <span class="text-sm">人間がレビューで指摘するコストを削減</span>
      </div>
    </div>
  </div>
  </div>
`);

---
layout: single
title: "AI Agents for Scattering Analysis"
permalink: /agents/
author_profile: true
classes: wide
excerpt: "One design for the AI agents in my scattering tools: a fixed list of tools on tested scientific cores, with numbers and guardrails in code."
---

<style>
  .ag-lede {
    font-size: 1.08rem;
    line-height: 1.75;
    color: #b0b0b0;
    max-width: 62rem;
    margin: 0.5rem 0 2.2rem;
  }
  .ag-lede strong { color: #ffffff; }

  .ag-section-title {
    color: #ffffff;
    font-size: clamp(1.6rem, 2.4vw, 2.1rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.1;
    margin: 3.6rem 0 0.5rem;
  }
  .ag-section-sub {
    color: var(--muted);
    font-size: 1rem;
    line-height: 1.5;
    margin: 0 0 1.6rem;
  }

  /* Design-pattern cards */
  .ag-pattern-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }
  .ag-pattern {
    background: var(--tile);
    border-radius: 22px;
    padding: 1.6rem 1.7rem;
  }
  .ag-pattern h4 {
    margin: 0 0 0.55rem;
    color: #ffffff;
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .ag-pattern p {
    margin: 0;
    color: #b0b0b0;
    font-size: 0.9rem;
    line-height: 1.6;
  }

  .ag-figure {
    margin: 1.6rem 0 0;
    max-width: 760px;
  }
  .ag-figure img {
    width: 100%;
    border: 1px solid var(--hairline);
    border-radius: 22px;
  }
  .ag-figure figcaption {
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.5;
    margin-top: 0.5rem;
  }

  /* Tool cards */
  .ag-tool-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;
  }
  .ag-tool {
    background: var(--tile);
    border-radius: 28px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    transition: background 0.25s ease;
  }
  .ag-tool:hover {
    background: var(--tile-hover);
  }
  .ag-tool:last-child { grid-column: 1 / -1; }
  .ag-tool-head {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    border-bottom: 1px solid var(--hairline);
    padding-bottom: 0.8rem;
    margin-bottom: 0.9rem;
  }
  .ag-tool-name {
    color: #ffffff;
    font-size: 1.45rem;
    font-weight: 600;
    letter-spacing: -0.015em;
  }
  .ag-tool-name span {
    color: var(--muted);
    letter-spacing: 0;
    font-weight: 400;
    font-size: 0.9rem;
  }
  .ag-tool-agent {
    color: #4facfe;
    font-size: 0.85rem;
    font-weight: 600;
  }
  .ag-tool p {
    color: #b0b0b0;
    font-size: 0.93rem;
    line-height: 1.6;
    margin: 0 0 0.8rem;
  }
  .ag-tool code,
  .ag-case code {
    font-size: 0.82rem;
    color: #d2e7ff;
    background: rgba(79, 172, 254, 0.08);
    padding: 0 3px;
    border-radius: 3px;
  }
  .page__content .ag-tool code::before,
  .page__content .ag-tool code::after,
  .page__content .ag-case code::before,
  .page__content .ag-case code::after { content: none; }
  .ag-tool-links {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .ag-tool-links a {
    color: #4facfe;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
  }
  .ag-tool-links a:hover { text-decoration: underline; }
  /* Links that open a web app are filled pills, as on the homepage */
  .ag-tool-links a[href^="https://drthyang.com/"] {
    background: #4facfe;
    color: #001427;
    font-weight: 500;
    border-radius: 980px;
    padding: 0.4rem 1.05rem;
  }
  .ag-tool-links a[href^="https://drthyang.com/"]:hover {
    background: #73bdff;
    text-decoration: none;
  }

  /* Case studies */
  .ag-case-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.2rem;
  }
  .ag-case {
    background: var(--tile);
    border-radius: 22px;
    padding: 1.6rem 1.7rem;
  }
  .ag-case-kicker {
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #4facfe;
    margin-bottom: 0.3rem;
  }
  .ag-case h4 {
    margin: 0 0 0.5rem;
    color: #ffffff;
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .ag-case .ag-case-stat {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
    margin: 0 0 0.6rem;
  }
  .ag-case:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .ag-case p {
    color: #b0b0b0;
    font-size: 0.92rem;
    line-height: 1.6;
    margin: 0;
  }

  /* Limits */
  .ag-limits {
    background: var(--tile);
    border-radius: 22px;
    padding: 1.6rem 1.8rem;
  }
  .ag-limits ul {
    margin: 0;
    padding-left: 1.1rem;
  }
  .ag-limits li {
    color: #b0b0b0;
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 0.5rem;
  }
  .ag-limits li:last-child { margin-bottom: 0; }
  .ag-limits strong { color: #ffffff; }

  /* Security: risk table */
  .ag-risk {
    background: var(--tile);
    border-radius: 22px;
    padding: 0.4rem 0.6rem;
    overflow: hidden;
  }
  .ag-risk-row {
    display: grid;
    grid-template-columns: 1fr 1.35fr 1.1fr;
    border-top: 1px solid var(--hairline);
  }
  .ag-risk-row:first-child { border-top: 0; }
  .ag-risk-row > div {
    padding: 0.8rem 1.1rem;
    color: #b0b0b0;
    font-size: 0.92rem;
    line-height: 1.55;
  }
  .ag-risk-row > div:first-child { color: #ffffff; font-weight: 600; }
  .ag-risk-head {
    background: transparent;
  }
  .ag-risk-head > div,
  .ag-risk-head > div:first-child {
    color: #4facfe;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.03em;
  }
  .ag-risk-note {
    color: var(--muted);
    font-size: 0.85rem;
    margin: 0.8rem 0 0;
  }

  .ag-cta-row {
    display: flex;
    justify-content: center;
    gap: 14px;
    flex-wrap: wrap;
    margin-top: 2.5rem;
  }

  @media (max-width: 900px) {
    .ag-pattern-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 768px) {
    .ag-pattern-grid,
    .ag-tool-grid,
    .ag-case-grid { grid-template-columns: 1fr; }
    .ag-risk-head { display: none; }
    .ag-risk-head + .ag-risk-row { border-top: 0; }
    .ag-risk-row { grid-template-columns: 1fr; padding: 0.5rem 0; }
    .ag-risk-row > div { padding: 0.25rem 1.1rem; }
    .ag-tool, .ag-pattern, .ag-case, .ag-limits { padding: 1.4rem 1.5rem; }
    .ag-tool { border-radius: 22px; }
    .ag-risk-row > div[data-label]::before {
      content: attr(data-label) ": ";
      color: #4facfe;
      font-size: 0.8rem;
      font-weight: 700;
    }
  }
</style>

<p class="ag-lede">
  I have been adding AI agents to the scattering software I build. They share one design: <strong>the agent can act only through a fixed list of tools, and each tool runs the same tested code the buttons run; refined values and metrics come from that code, not from the model.</strong>
</p>

<figure class="ag-figure">
  <img src="/assets/images/agent-tool-architecture.svg" alt="How the agents are constrained: the language model, local or cloud, can only send tool calls to a fixed list of agent tools in the browser. The tools check their inputs, ask for approval and can be undone; they call the engine and the data, which run locally, and read written skills. There is no tool for files, the shell, the web or code execution.">
  <figcaption>The tool list is the model&#39;s only way in.</figcaption>
</figure>

<h2 class="ag-section-title">Tool design</h2>
<p class="ag-section-sub">Six choices that run through the tools.</p>

<div class="ag-pattern-grid">
  <div class="ag-pattern">
    <h4>The tool list is the only way in</h4>
    <p>The model cannot reach the data or the engine directly. It can only call a fixed list of tools, and none of them reads files, runs a shell, browses the web or executes code.</p>
  </div>
  <div class="ag-pattern">
    <h4>A tool call is a button press</h4>
    <p>Each tool runs the same tested code as the page&#39;s own control (1,700+ tests in MATERIA alone), so the agent can do nothing the page cannot. MATERIA and NEXPLAN serve the same code to other agents over MCP.</p>
  </div>
  <div class="ag-pattern">
    <h4>Checked, approved, undoable</h4>
    <p>Every input is validated before a tool runs. In MATERIA and NEBULA3D a change waits for your approval, or runs in Auto if you choose, and every change can be undone.</p>
  </div>
  <div class="ag-pattern">
    <h4>Numbers come from code</h4>
    <p>The model chooses what to run and explains the result. Refined values and metrics come from tested code, never from the model.</p>
  </div>
  <div class="ag-pattern">
    <h4>Guardrails in code</h4>
    <p>Rules a prompt could forget are enforced in code, from correlation limits to a hard-limit veto. A failure on real data becomes a test that replays in CI.</p>
  </div>
  <div class="ag-pattern">
    <h4>Local or cloud models</h4>
    <p>With a local model (Ollama, LM Studio) nothing leaves the machine. With a cloud model, the conversation and the tool results go to the provider you choose.</p>
  </div>
</div>

<h2 class="ag-section-title">What each agent does</h2>
<p class="ag-section-sub">Four scattering tools and one materials-screening experiment.</p>

<div class="ag-tool-grid">
  <div class="ag-tool">
    <div class="ag-tool-head">
      <span class="ag-tool-name">MATERIA</span>
      <span class="ag-tool-agent">MATERIA Copilot &middot; MCP server</span>
    </div>
    <p>A Copilot beside a powder or PDF fit, on Claude or a local model, that works through the page&#39;s own controls. You approve each change or let it run in <em>Auto</em>; every change can be undone, and the engine, not the model, computes the refined values. An MCP server opens the same core to other agents.</p>
    <div class="ag-tool-links">
      <a href="https://drthyang.com/materia-platform/" target="_blank" rel="noopener noreferrer">Launch ▶</a>
      <a href="https://github.com/drthyang/materia-platform" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>

  <div class="ag-tool">
    <div class="ag-tool-head">
      <span class="ag-tool-name">NEBULA3D</span>
      <span class="ag-tool-agent">NEBULA Pilot</span>
    </div>
    <p>An agent beside every page of the 3D-ΔPDF console, on a local or cloud model. It grades each reduction stage from unit-tested metrics, checks the ΔPDF against the crystal&#39;s symmetry, and tunes the pipeline from a checked catalog; a trial past a hard limit cannot win.</p>
    <div class="ag-tool-links">
      <a href="https://drthyang.com/nebula3d/" target="_blank" rel="noopener noreferrer">Launch ▶</a>
      <a href="https://github.com/drthyang/nebula3d" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>

  <div class="ag-tool">
    <div class="ag-tool-head">
      <span class="ag-tool-name">RMCProfile Workbench</span>
      <span class="ag-tool-agent">AI Copilot (beta)</span>
    </div>
    <p>A chatbox on every page, on a local or cloud model, that answers questions about a reverse Monte Carlo run by calling the Workbench&#39;s own analyses; deterministic checks read each result. The Workbench is live; the Copilot is not deployed yet.</p>
    <div class="ag-tool-links">
      <a href="https://drthyang.com/rmc-toolkits/" target="_blank" rel="noopener noreferrer">Launch ▶</a>
      <a href="https://github.com/drthyang/rmc-toolkits" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>

  <div class="ag-tool">
    <div class="ag-tool-head">
      <span class="ag-tool-name">NEXPLAN <span>(work in progress)</span></span>
      <span class="ag-tool-agent">26 MCP tools</span>
    </div>
    <p>My personal SNS experiment planner serves its calculations to agents as MCP tools, with hand-off tools that write the next tool&#39;s inputs: an instrument file for MATERIA, symmetry operations and Bragg positions for NEBULA3D and the NeXus Viewer.</p>
    <div class="ag-tool-links">
      <a href="https://drthyang.com/nexplan/" target="_blank" rel="noopener noreferrer">Launch ▶</a>
      <a href="https://github.com/drthyang/nexplan" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>

  <div class="ag-tool">
    <div class="ag-tool-head">
      <span class="ag-tool-name">Athanor <span>(exploratory)</span></span>
      <span class="ag-tool-agent">Closed-loop screening agent</span>
    </div>
    <p>An agent that proposes candidate compositions, screens them with physics-grounded surrogates and iterates, on local models by default. Compared with non-LLM baselines under the same relaxation cap, not matched total compute.</p>
    <div class="ag-tool-links">
      <a href="https://github.com/drthyang/agentic-ai-materials" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>
</div>

<h2 class="ag-section-title">Case studies</h2>
<p class="ag-section-sub">From validation rounds on real data; each round fixed what it exposed.</p>

<div class="ag-case-grid">
  <div class="ag-case">
    <div class="ag-case-kicker">MATERIA &middot; neutron powder (D1A)</div>
    <h4>PbSO₄: why is the fit poor?</h4>
    <p class="ag-case-stat">wR 12% → 3.7%</p>
    <p>On the GSAS-II tutorial data, the Copilot&#39;s fit diagnosis found the missing peak asymmetry.</p>
  </div>

  <div class="ag-case">
    <div class="ag-case-kicker">MATERIA &middot; lab X-ray (Cu Kα)</div>
    <h4>Fluorapatite: is the cell right?</h4>
    <p class="ag-case-stat">1 part in 10⁵</p>
    <p>Once the cell check handled lab data (the Kα₂ doublet, a zero shift), its cell agreed with GSAS-II&#39;s refined cell to 1 part in 10⁵.</p>
  </div>

  <div class="ag-case">
    <div class="ag-case-kicker">MATERIA &middot; neutron powder, unpublished data</div>
    <h4>High-entropy AWO₄: what is the magnetic structure?</h4>
    <p class="ag-case-stat">Same answer in every live run</p>
    <p>The Copilot found the propagation vector, ranked the candidate magnetic space groups, and refined the moments with the nuclear model held. Repeated runs found the same k-vector, group and moment.</p>
  </div>

  <div class="ag-case">
    <div class="ag-case-kicker">NEBULA3D &middot; a measured 6/mmm volume</div>
    <h4>Does the ΔPDF keep the crystal&#39;s symmetry?</h4>
    <p class="ag-case-stat">Six-fold partners → agree to rounding</p>
    <p>A symmetry check exposed a pipeline defect: six-fold partners in the ΔPDF no longer agreed. Now they agree to rounding, a fix to the pipeline, not an agent result.</p>
  </div>

  <div class="ag-case">
    <div class="ag-case-kicker">RMCProfile Workbench &middot; two local models</div>
    <h4>Does the AI Copilot hold up on a real model?</h4>
    <p class="ag-case-stat">5 of 6 and 4 of 6 fully right</p>
    <p>Six questions on the demo run: every tool call was valid, and the runs exposed four bugs, now fixed. Both models rated every answer &ldquo;achieved&rdquo;, so trust the checks, not the verdict.</p>
  </div>
</div>

<h2 class="ag-section-title">Security</h2>
<p class="ag-section-sub">What could go wrong, what limits it, and what is still open.</p>

<div class="ag-risk">
  <div class="ag-risk-row ag-risk-head">
    <div>Risk</div>
    <div>What limits it</div>
    <div>Still open</div>
  </div>
  <div class="ag-risk-row">
    <div>The model takes an action nobody intended</div>
    <div data-label="What limits it">A fixed tool list and checked inputs; approval and undo for every change.</div>
    <div data-label="Still open">Approval only helps if the person reads the card.</div>
  </div>
  <div class="ag-risk-row">
    <div>Data leaves the machine</div>
    <div data-label="What limits it">With a local model nothing leaves, and the app sends no telemetry.</div>
    <div data-label="Still open">With a cloud model, the conversation and the tool results go to that provider.</div>
  </div>
  <div class="ag-risk-row">
    <div>Text in a loaded file steers the model</div>
    <div data-label="What limits it">It can still only call the tools, changes need approval, and the chat renders no links, images or HTML.</div>
    <div data-label="Still open">Bounded, not prevented.</div>
  </div>
  <div class="ag-risk-row">
    <div>The API key or the app code is compromised</div>
    <div data-label="What limits it">A static page with no server of mine; the key stays in the browser.</div>
    <div data-label="Still open">No independent security review yet.</div>
  </div>
</div>
<p class="ag-risk-note">Checked in the MATERIA source code, November 2026.</p>

<h2 class="ag-section-title">Limits</h2>
<p class="ag-section-sub">What this work has not shown yet.</p>

<div class="ag-limits">
  <ul>
    <li><strong>Tested on real models,</strong> on scenarios written from real failures, 3 runs each. NEBULA Pilot passed 27/27 with Claude Sonnet 5.5 and Haiku 5.5, and locally 17/27 with qwen3:32b and 15/27 with gemma4:26b (2026-10-10). MATERIA Copilot (2026-10-11) passed 38/45 with Sonnet 5.5 and 36/45 with Haiku 5.5 on 15 powder and PDF scenarios. The RMCProfile Copilot&#39;s real-model test is still a spot check. These test my own scenarios; they are not accuracy claims.</li>
    <!-- Sources: nebula3d docs/evals.md (main); materia-platform docs/AGENT_EVALS.md (runs at 2eec39d, merged to main in PR #42). -->
    <li><strong>A handful of datasets.</strong> The validation rounds cover a few real datasets, not a benchmark.</li>
    <li><strong>Exploratory work.</strong> Athanor is an early prototype.</li>
    <li><strong>Solo work.</strong> Personal open-source work by one developer; not peer reviewed.</li>
    <li><strong>A person decides.</strong> Guardrails limit what an agent can change, not whether its explanation is right. Check anything you publish against established tools.</li>
  </ul>
</div>

<div class="ag-cta-row">
  <a href="/software/" class="btn btn--primary">Packages &amp; Tools</a>
  <a href="/research/" class="btn btn--inverse">Research</a>
</div>

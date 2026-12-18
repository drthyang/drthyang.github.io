---
layout: single
author_profile: false
classes: wide
seo_title: "Tsung-Han Yang, Ph.D. — AI for Science × Materials Physics"
description: "Tsung-Han Yang, Ph.D.: materials physicist building physics-grounded ML and LLM-agent tools for scattering data, and browser apps for structure refinement, diffuse scattering and RMC analysis."
---

<style>
  /* Hero */
  .hero {
    padding: 1rem 0 2.6rem;
    border-bottom: 1px solid var(--hairline);
    margin-bottom: 3rem;
  }
  .hero-who {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    margin-bottom: 1.4rem;
  }
  .hero-who img {
    width: 84px;
    height: 84px;
    border-radius: 50%;
    object-fit: cover;
    flex: none;
  }
  .hero-name {
    color: #fff;
    font-size: clamp(2.1rem, 4vw, 3rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin: 0;
  }
  .hero .hero-line {
    color: #f5f5f7;
    font-size: clamp(1.15rem, 1.9vw, 1.45rem);
    line-height: 1.45;
    max-width: 40rem;
    margin: 0 0 0.9rem;
  }
  .hero .hero-meta {
    color: #86868b;
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0;
  }
  .hero-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 1.4rem;
  }
  .hero-links a {
    color: #e8e8ed;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 980px;
    padding: 0.45rem 1.1rem;
    font-size: 0.9rem;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.2s ease;
  }
  .hero-links a:hover {
    background: rgba(79, 172, 254, 0.2);
    color: #fff;
  }
  .hero-links a.primary {
    background: #4facfe;
    color: #001427;
  }

  /* Recent findings: the result leads, the paper is cited underneath */
  .hero .findings-label {
    margin: 2.2rem 0 0.8rem;
    color: #86868b;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .findings {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }
  .finding {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: var(--tile);
    border-radius: 18px;
    padding: 1.1rem 1.25rem 1.2rem;
    text-decoration: none;
    transition: background 0.2s ease;
  }
  .finding:hover {
    background: var(--tile-hover);
  }
  .finding .finding-text {
    color: #f5f5f7;
    font-size: 1rem;
    line-height: 1.45;
    font-weight: 500;
    margin: 0;
  }
  .finding .finding-cite {
    color: #86868b;
    font-size: 0.8rem;
    line-height: 1.45;
    margin: 0.7rem 0 0;
  }
  .finding:hover .finding-cite {
    color: #4facfe;
  }
  @media (max-width: 900px) {
    .findings {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 600px) {
    .hero-who img {
      width: 64px;
      height: 64px;
    }
    .hero-links {
      gap: 8px;
    }
    .hero-links a {
      padding: 0.45rem 0.9rem;
    }
  }
  /* No sidebar on the homepage: use the full content width */
  @media (min-width: 1024px) {
    body.wide .page {
      float: none;
      width: 100%;
      padding-inline-end: 0;
    }
  }

  /* Section headers */
  .home-section-title {
    color: #fff;
    font-size: clamp(1.6rem, 2.4vw, 2.1rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.1;
    margin: 0 0 0.5rem;
  }
  .home-section-sub {
    color: var(--muted);
    font-size: 1rem;
    line-height: 1.5;
    margin: 0 0 1.6rem;
  }

  /* Pillar Strip */
  .pillar-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 1fr;
    gap: 1rem;
    margin-bottom: 2.5rem;
  }
  .pillar-card {
    background: var(--tile);
    border-radius: 22px;
    padding: 1.6rem 1.7rem;
  }
  .pillar-card h3 {
    margin: 0 0 0.55rem;
    color: #fff;
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: -0.01em;
  }
  .pillar-card p {
    margin: 0;
    color: #b0b0b0;
    font-size: 0.9rem;
    line-height: 1.65;
  }
  .pillar-card .pillar-proof {
    margin-top: 0.75rem;
    color: #d2e7ff;
    font-size: 0.82rem;
    line-height: 1.5;
  }
  .pillar-proof strong {
    color: #ffffff;
  }
  .pillar-card {
    display: flex;
    flex-direction: column;
  }
  .pillar-link {
    margin-top: auto;
    padding-top: 0.7rem;
    font-size: 0.82rem;
    font-weight: 600;
    color: #4facfe;
    text-decoration: none;
  }
  .pillar-link:hover { text-decoration: underline; }

  /* App Card Grid */
  .app-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 1fr;
    gap: 1.2rem;
    margin-bottom: 2.5rem;
  }
  .core-card {
    background: var(--tile);
    padding: 2rem;
    border-radius: 28px;
    display: flex;
    flex-direction: column;
    height: 100%;
    transition: background 0.25s ease;
  }
  .core-card:hover {
    background: var(--tile-hover);
  }
  .core-card h3 {
    margin: 0 0 0.6rem;
    color: #ffffff;
    font-size: 1.45rem;
    font-weight: 600;
    letter-spacing: -0.015em;
  }
  .core-card p {
    font-size: 0.95rem;
    color: #b0b0b0;
    line-height: 1.6;
    margin-bottom: 1.1rem;
  }
  .card-footer { margin-top: auto; }
  .tag-container {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 1rem;
  }
  .mini-tag {
    background: rgba(255, 255, 255, 0.08);
    color: #d2d2d7;
    border-radius: 980px;
    font-size: 0.75rem;
    padding: 3px 10px;
  }
  .card-links {
    display: flex;
    gap: 14px;
    align-items: center;
  }
  .card-links a {
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    color: #4facfe;
  }
  .card-links a.launch {
    background: #4facfe;
    color: #001427;
    font-weight: 500;
    border-radius: 980px;
    padding: 0.4rem 1.05rem;
  }
  .card-links a.launch:hover { background: #73bdff; }

  /* CTA row */
  .cta-row {
    display: flex;
    justify-content: center;
    gap: 14px;
    flex-wrap: wrap;
    margin-top: 3rem;
  }

  @media (max-width: 900px) {
    .app-grid {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 768px) {
    .pillar-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

<div class="hero">
  <div class="hero-who">
    <img src="{{ site.author.avatar | relative_url }}" alt="Tsung-Han Yang" width="84" height="84">
    <h1 class="hero-name">Tsung-Han Yang</h1>
  </div>
  <!-- Placeholder one-liner (the "builder" draft) until the final wording is chosen. -->
  <p class="hero-line">Materials physicist who builds tested software and AI agents for scattering data, from measurement to atomic and magnetic structure.</p>
  <p class="hero-meta">Postdoctoral researcher, Oak Ridge National Laboratory &middot; PhD in Physics, Brown University</p>
  <div class="hero-links">
    <!-- Add the CV here as the first link, class="primary", once assets/resume.pdf exists. -->
    {%- assign wanted = "Google Scholar,GitHub,LinkedIn,Email" | split: "," -%}
    {%- for w in wanted -%}
      {%- for link in site.author.links -%}
        {%- if link.label == w -%}
          {%- if w == "Email" %}
    <a href="{{ link.url }}">Email</a>
          {%- else %}
    <a href="{{ link.url }}" target="_blank" rel="noopener noreferrer">{% if w == "Google Scholar" %}Scholar{% else %}{{ w }}{% endif %}</a>
          {%- endif -%}
        {%- endif -%}
      {%- endfor -%}
    {%- endfor %}
  </div>

  <p class="findings-label">Recent findings</p>
  <div class="findings">
    {%- assign featured = site.data.publications | where_exp: "p", "p.featured" | sort: "featured" -%}
    {%- for p in featured -%}
      {%- if p.links.doi and p.links.doi != "" -%}
        {%- assign href = "https://doi.org/" | append: p.links.doi -%}
      {%- else -%}
        {%- assign href = "https://arxiv.org/abs/" | append: p.links.arxiv -%}
      {%- endif -%}
      {%- assign first_author = p.authors | split: ", " | first %}
    <a class="finding" href="{{ href }}" target="_blank" rel="noopener noreferrer">
      <p class="finding-text">{{ p.finding }}</p>
      <p class="finding-cite">{{ first_author }} <i>et al.</i>, {{ p.venue | replace: " (under review)", "" }} ({{ p.year }}){% if p.type == "Preprint" %}, under review{% endif %}&nbsp;&rarr;</p>
    </a>
    {%- endfor %}
  </div>
</div>

<h2 class="home-section-title">Capability map</h2>
<p class="home-section-sub">Sample → signal → model → software: a connected toolkit for turning hard materials data into decisions.</p>

<div class="pillar-grid">
  <div class="pillar-card">
    <h3>Synthesis & Sample Prep</h3>
    <p>Prepare crystals, polycrystalline samples, and thin films; tune synthesis routes; handle air-sensitive workflows; and screen sample quality before beamtime or surface measurements.</p>
    <p class="pillar-proof"><strong>Proof:</strong> Flux/CVT growth, glovebox synthesis, MBE prep.</p>
    <a class="pillar-link" href="/research/">Research projects →</a>
  </div>
  <div class="pillar-card">
    <h3>Scattering & Metrology</h3>
    <p>Design neutron, synchrotron, and STM measurements, then convert diffraction, PDF, diffuse, inelastic, low-temperature, and high-pressure data into structure-property constraints.</p>
    <p class="pillar-proof"><strong>Proof:</strong> ORNL/SNS; neutron, synchrotron, STM studies.</p>
    <a class="pillar-link" href="/publications/">Publications →</a>
  </div>
  <div class="pillar-card">
    <h3>Modeling & Interpretation</h3>
    <p>Use DFT, phonons, Reverse Monte Carlo, Rietveld/magnetic refinement, and symmetry analysis to test mechanisms for disorder, magnetism, topology, and lattice dynamics.</p>
    <p class="pillar-proof"><strong>Proof:</strong> Nature Communications, JACS, PRB/PRR studies.</p>
    <a class="pillar-link" href="/publications/">Publications →</a>
  </div>
  <div class="pillar-card">
    <h3>Scientific Software & AI</h3>
    <p>Build Python/HPC and browser-first tools with Pyodide/WebGPU/React, plus AI agents on top of them, with numbers and guardrails in tested code.</p>
    <p class="pillar-proof"><strong>Proof:</strong> MATERIA, NEBULA3D, RMCProfile Workbench, RMC Phonon Dynamics.</p>
    <a class="pillar-link" href="/software/">Packages & tools →</a>
  </div>
</div>

<h2 class="home-section-title">Scientific software I ship</h2>
<p class="home-section-sub">Browser-first research tools for structure refinement and neutron/RMC/phonon analysis: local data, inspectable workflows, and reproducible outputs. <a href="/agents/" style="color: #4facfe; text-decoration: none; font-weight: 600;">How their AI agents are built →</a></p>

<div class="app-grid">
  <div class="core-card">
    <h3>MATERIA</h3>
    <p>Crystal &amp; magnetic structure refinement in the browser: Rietveld and single-crystal fits for the average structure, PDF for the local one, plus magnetic and distortion symmetry analysis. With MATERIA Copilot, an in-app AI agent.</p>
    <div class="card-footer">
      <div class="tag-container">
        <span class="mini-tag">Rietveld</span>
        <span class="mini-tag">PDF</span>
        <span class="mini-tag">AI Agent</span>
      </div>
      <div class="card-links">
        <a class="launch" href="https://drthyang.com/materia-platform/">Launch ▶</a>
        <a href="https://github.com/drthyang/materia-platform">GitHub</a>
      </div>
    </div>
  </div>

  <div class="core-card">
    <h3>NEBULA3D</h3>
    <p>Cleans 3D neutron diffuse-scattering volumes and computes 3D-&Delta;PDF maps in the browser via Pyodide, with NEBULA Pilot, an AI agent that grades and tunes each stage within hard limits.</p>
    <div class="card-footer">
      <div class="tag-container">
        <span class="mini-tag">Pyodide</span>
        <span class="mini-tag">3D-&Delta;PDF</span>
        <span class="mini-tag">AI Agent</span>
      </div>
      <div class="card-links">
        <a class="launch" href="https://drthyang.com/nebula3d/">Launch ▶</a>
        <a href="https://github.com/drthyang/nebula3d">GitHub</a>
      </div>
    </div>
  </div>

  <div class="core-card">
    <h3>RMCProfile Workbench</h3>
    <p>Dashboard for RMCProfile/STOG refinements — live monitoring, space-group detection, WebGPU KDE slices, and an AI Copilot (beta) that answers questions by running the dashboard&#39;s own analyses.</p>
    <div class="card-footer">
      <div class="tag-container">
        <span class="mini-tag">AI Copilot</span>
        <span class="mini-tag">WebGPU</span>
        <span class="mini-tag">RMCProfile</span>
      </div>
      <div class="card-links">
        <a class="launch" href="https://drthyang.com/rmc-toolkits/">Launch ▶</a>
        <a href="https://github.com/drthyang/rmc-toolkits">GitHub</a>
      </div>
    </div>
  </div>

  <div class="core-card">
    <h3>RMC Phonon Dynamics</h3>
    <p>Harmonic phonon band structures, DOS, animated 3D modes, and simulated INS spectra inferred from RMC ensembles — GPU-accelerated in the browser with WebGPU.</p>
    <div class="card-footer">
      <div class="tag-container">
        <span class="mini-tag">WebGPU</span>
        <span class="mini-tag">Phonons</span>
        <span class="mini-tag">INS</span>
      </div>
      <div class="card-links">
        <a class="launch" href="https://drthyang.com/rmc-phonon-dynamics/">Launch ▶</a>
        <a href="https://github.com/drthyang/rmc-phonon-dynamics">GitHub</a>
      </div>
    </div>
  </div>
</div>

<div class="cta-row">
  <a href="/publications/" class="btn btn--primary">View Publications</a>
</div>

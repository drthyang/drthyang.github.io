---
layout: single
title: "Work"
permalink: /work/
author_profile: false
classes: wide solo
description: "Tsung-Han Yang's work: scattering studies of magnetism, topology and local order in quantum materials, the browser tools built for that analysis, and the AI agents inside them."
---

<style>
  .work-page .w-lede {
    color: var(--muted);
    font-size: clamp(1rem, 1.6vw, 1.2rem);
    line-height: 1.5;
    max-width: 46rem;
    margin: -0.4rem 0 2.6rem;
  }
  .work-page section {
    margin: 0 0 3rem;
  }
  .work-page h2 {
    color: #fff;
    font-size: clamp(1.4rem, 2.2vw, 1.8rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    margin: 0 0 0.4rem;
    border: 0;
    padding: 0;
  }
  .work-page .w-sub {
    color: var(--muted);
    font-size: 0.95rem;
    line-height: 1.5;
    max-width: 46rem;
    margin: 0 0 1.2rem;
  }
  .w-grid {
    display: grid;
    gap: 12px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .w-grid.two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .w-grid.four {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .w-grid li {
    margin: 0;
  }
  .w-tile {
    display: flex;
    flex-direction: column;
    gap: 4px;
    height: 100%;
    background: var(--tile);
    border-radius: 16px;
    padding: 1rem 1.1rem 1.05rem;
    text-decoration: none;
    transition: background 0.2s ease;
  }
  a.w-tile:hover {
    background: var(--tile-hover);
  }
  .w-tile .w-eb {
    color: var(--muted);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  .w-tile b {
    color: #f5f5f7;
    font-size: 0.98rem;
    font-weight: 600;
    line-height: 1.35;
  }
  .w-tile .w-line {
    color: #b0b0b0;
    font-size: 0.85rem;
    line-height: 1.45;
  }
  .w-tile .w-links {
    display: flex;
    gap: 14px;
    margin-top: auto;
    padding-top: 8px;
    font-size: 0.82rem;
    font-weight: 500;
  }
  .w-links a,
  .w-more a {
    color: #4facfe;
    text-decoration: none;
  }
  .w-links a:hover,
  .w-more a:hover {
    text-decoration: underline;
  }
  .w-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .w-chips li {
    margin: 0;
    color: #e8e8ed;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 980px;
    padding: 0.35rem 0.9rem;
    font-size: 0.82rem;
  }
  .work-page .w-more {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin: 1.1rem 0 0;
    font-size: 0.9rem;
    font-weight: 500;
  }
  @media (max-width: 1100px) {
    .w-grid.four {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 640px) {
    .w-grid.two,
    .w-grid.four {
      grid-template-columns: 1fr;
    }
  }
</style>

<div class="work-page">

<p class="w-lede">Quantum-materials research, the tools I build for it, and the AI agents inside those tools.</p>

<section id="research">
  <h2>Research</h2>
  <p class="w-sub">Scattering studies of magnetism, topology and local order in quantum materials.</p>
  <ul class="w-grid two">
    <li><a class="w-tile" href="/research/#kagome-topology"><b>Topology and magnetism in kagome metals</b><span class="w-line">Can the lattice switch a Weyl state?</span></a></li>
    <li><a class="w-tile" href="/research/#local-order"><b>Hidden local order beyond the average structure</b><span class="w-line">What happens locally when the spins order?</span></a></li>
    <li><a class="w-tile" href="/research/#lattice-dynamics"><b>From static ensembles to lattice dynamics</b><span class="w-line">What do static RMC snapshots say about dynamics?</span></a></li>
    <li><a class="w-tile" href="/research/#experiments"><b>Experimental grounding</b><span class="w-line">Crystals and films, neutron and synchrotron experiments, and STM.</span></a></li>
  </ul>
  <p class="w-more"><a href="/research/">Research &rarr;</a><a href="/publications/">Publications &rarr;</a></p>
</section>

<section id="tools">
  <h2>Tools</h2>
  <p class="w-sub">Open-source tools from measurement to structure; the browser apps keep your data on your machine.</p>
  <ul class="w-grid four">
  {% for t in site.data.tools %}{% if t.tools != false %}
    <li><div class="w-tile"><span class="w-eb">{{ t.status }}</span><b>{{ t.short | default: t.name }}</b><span class="w-line">{{ t.line }}</span>
      <span class="w-links">{% if t.app %}<a href="{{ t.app }}">Open app</a>{% endif %}<a href="/software/#{{ t.id }}">Details</a></span></div></li>
  {% endif %}{% endfor %}
  </ul>
  <p class="w-more"><a href="/ecosystem/">How the tools connect &rarr;</a><a href="/software/">All tools &rarr;</a></p>
</section>

<section id="agents">
  <h2>AI agents</h2>
  <p class="w-sub">Can LLM agents help with the expert steps of scattering analysis? Mine act only through a fixed list of tested tools, and the numbers come from code.</p>
  <ul class="w-chips">
    <li>MATERIA Copilot</li>
    <li>NEBULA Pilot</li>
    <li>Workbench AI Copilot (beta)</li>
    <li>MOTIF assistant</li>
    <li>NeXus Viewer MCP server</li>
  </ul>
  <p class="w-more"><a href="/agents/">How the agents are built &rarr;</a></p>
</section>

</div>

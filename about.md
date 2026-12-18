---
layout: single
title: "About"
permalink: /about/
author_profile: true
classes: wide
description: "Tsung-Han Yang is a materials scientist and postdoctoral researcher at Oak Ridge National Laboratory (Ph.D. in Physics, Brown University) working on AI for Science, neutron and X-ray scattering, and scientific software."
---

<style>
  .about { max-width: 820px; color: #b0b0b0; }
  .about .ab-intro { font-size: 1.05rem; line-height: 1.75; margin: 0 0 2.4rem; }
  .about h2 {
    color: #fff;
    font-size: 1.35rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    margin: 2.6rem 0 1rem;
    border: 0;
    padding: 0;
  }
  .about .ab-text { font-size: 1rem; line-height: 1.75; }

  /* Short bio: two versions to copy */
  .bio { background: var(--tile); border-radius: 18px; padding: 1.1rem 1.3rem 1.3rem; }
  .bio-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 0.9rem; }
  .bio-bar button {
    font: inherit; font-size: 0.82rem; font-weight: 500; cursor: pointer;
    color: #e8e8ed; background: rgba(255, 255, 255, 0.08);
    border: 0; border-radius: 980px; padding: 0.35rem 0.95rem;
  }
  .bio-bar button[aria-selected="true"] { background: #4facfe; color: #001427; }
  .bio-bar .bio-copy { margin-left: auto; background: transparent; color: #4facfe; border: 1px solid rgba(79, 172, 254, 0.5); }
  .bio-bar .bio-copy:hover { background: rgba(79, 172, 254, 0.15); }
  .about .bio-text { color: #e8e8ed; font-size: 0.98rem; line-height: 1.7; margin: 0; }
  .about .bio-note { color: var(--muted); font-size: 0.8rem; margin: 0.8rem 0 0; }

  /* Timeline */
  .timeline { list-style: none; margin: 0; padding: 0; border-left: 1px solid var(--hairline); }
  .timeline li { position: relative; margin: 0 0 1.1rem; padding-left: 1.4rem; }
  .timeline li::before {
    content: ""; position: absolute; left: -5px; top: 0.55rem;
    width: 9px; height: 9px; border-radius: 50%; background: #4facfe;
  }
  .timeline .tl-years { display: block; color: #4facfe; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.03em; }
  .timeline .tl-role { color: #f5f5f7; font-weight: 600; }
  .timeline .tl-place { color: #b0b0b0; }

  /* Strengths */
  .ab-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .ab-card { background: var(--tile); border-radius: 18px; padding: 1.1rem 1.25rem 1.2rem; }
  .ab-card h3 { color: #f5f5f7; font-size: 1rem; font-weight: 600; line-height: 1.35; margin: 0 0 0.5rem; }
  .about .ab-card p { font-size: 0.88rem; line-height: 1.6; margin: 0; }
  @media (max-width: 768px) { .ab-cards { grid-template-columns: 1fr; } }
</style>

<div class="about">

<p class="ab-intro">I am an experimental and computational materials scientist working at the intersection of <span class="highlight">AI for Science</span> and materials physics, currently a Postdoctoral Researcher at Oak Ridge National Laboratory. I build ML and LLM tools grounded in real materials R&D, atomic-scale characterization, and physics-based modeling, with a focus on understanding how structure, disorder, magnetism, interfaces, and defects control material behavior.</p>

<h2>Short bio</h2>
<div class="bio">
  <div class="bio-bar" role="tablist" aria-label="Bio version">
    <button type="button" role="tab" aria-selected="true" aria-controls="bio-academic" data-bio="bio-academic">Academic</button>
    <button type="button" role="tab" aria-selected="false" aria-controls="bio-industry" data-bio="bio-industry">Industry</button>
    <button type="button" class="bio-copy">Copy</button>
  </div>
  <p class="bio-text" id="bio-academic" role="tabpanel">{{ site.data.bio.academic }}</p>
  <p class="bio-text" id="bio-industry" role="tabpanel" hidden>{{ site.data.bio.industry }}</p>
  <p class="bio-note">For talks, posters and announcements; copy it as is or shorten it.</p>
</div>

<h2>Timeline</h2>
<ul class="timeline">
{% for e in site.data.timeline %}
  <li>{% if e.years != "" and e.years %}<span class="tl-years">{{ e.years }}</span>{% elsif e.current %}<span class="tl-years">Now</span>{% endif %}<span class="tl-role">{{ e.role }}</span><span class="tl-place">, {{ e.place }}</span></li>
{% endfor %}
</ul>

<h2>Industry direction</h2>
<p class="ab-text">I am interested in roles where materials expertise, experimental problem-solving, and AI-driven modeling support the development of next-generation technologies. My strongest fit is in AI for Science / materials informatics, materials R&D, quantum device materials, semiconductor-adjacent materials, advanced metrology, and scientific computing for complex physical systems.</p>
<p class="ab-text">My goal is to translate deep research experience into practical R&D impact: connecting atomic-scale structure, disorder, interfaces, and defects to device-relevant material behavior, while building reproducible workflows that make complex characterization data more actionable for research and engineering teams.</p>

<h2>Technical strengths</h2>
<div class="ab-cards">
    <div class="ab-card">
      <h3>Experimental Materials Research & Project Execution</h3>
      <p>I design and execute neutron and synchrotron scattering experiments on quantum, magnetic, topological, and strongly correlated materials. My work includes proposal development, beamline execution, sample-environment planning, data-quality troubleshooting, and coordination with facility scientists and collaborators under time-sensitive experimental conditions.</p>
    </div>
    <div class="ab-card">
      <h3>Materials Characterization, Synthesis & Experimental Systems</h3>
      <p>My hands-on experience includes neutron/X-ray diffraction, total scattering/PDF, diffuse scattering, inelastic neutron scattering, STM/SP-STM, MBE thin-film growth, UHV systems, crystal synthesis, inert-atmosphere handling, cryogenic/high-pressure measurements, and custom experimental setup integration. I use these methods to connect structure, disorder, interfaces, magnetism, and defects to material behavior.</p>
    </div>
    <div class="ab-card">
      <h3>Computational Modeling & Scientific Software</h3>
      <p>I develop Python/C++ workflows for scientific data analysis, inverse modeling, and materials simulation. My work includes Reverse Monte Carlo analysis, PDF modeling, magnetic refinement, DFT, phonon calculations, symmetry analysis, HPC workflows, and reproducible experiment–simulation comparison.</p>
    </div>
    <div class="ab-card">
      <h3>AI for Science — ML & LLM Agent Tooling</h3>
      <p>I build ML and LLM tools grounded in real materials R&D rather than black-box prediction: browser-first scientific apps (Pyodide/WebGPU/React), and AI agents that work through those apps&#39; own analyses, in-app or over <span class="highlight">MCP tools</span>, on local or cloud models. Live in <span class="highlight">MATERIA</span>, <span class="highlight">NEBULA3D</span>, <span class="highlight">RMCProfile Workbench</span> (AI Copilot, beta) and <span class="highlight">NEXPLAN</span> (MCP tools), with <span class="highlight">Athanor</span> as an exploratory materials-screening agent. One design runs through all of them (<a href="/agents/">AI agents for scattering analysis</a>).</p>
    </div>
</div>

</div>

<script>
  (function () {
    var bar = document.querySelector('.bio-bar');
    if (!bar) return;
    var tabs = bar.querySelectorAll('[data-bio]');
    var copy = bar.querySelector('.bio-copy');
    function shown() { return document.querySelector('.bio-text:not([hidden])'); }
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (o) {
          var on = o === t;
          o.setAttribute('aria-selected', on ? 'true' : 'false');
          document.getElementById(o.dataset.bio).hidden = !on;
        });
        copy.textContent = 'Copy';
      });
    });
    copy.addEventListener('click', function () {
      var text = shown().textContent.trim();
      var done = function () { copy.textContent = 'Copied'; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { copy.textContent = 'Select and copy'; });
      } else {
        var r = document.createRange(); r.selectNodeContents(shown());
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        copy.textContent = 'Selected: press Ctrl+C';
      }
    });
  })();
</script>

---
layout: splash
title: "Packages & Tools"
author_profile: true
classes: wide
header:
  overlay_image: /assets/images/josh-redd-u_RiRTA_TtY-unsplash.jpg
  overlay_filter: 0.0
  caption: "Photo by [Josh Redd](https://unsplash.com/@joshredd?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText) on [Unsplash](https://unsplash.com/photos/gold-and-black-leather-textile-u_RiRTA_TtY?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText)"
description: "Browser-based research tools by Tsung-Han Yang: MATERIA Workbench for crystal and magnetic structure refinement, NEBULA3D for 3D-ΔPDF, RMCProfile Workbench, RMC Phonon Dynamics, NeXus Viewer and NEXPLAN."
---

<style>
  /* Single Column Layout */
  .software-container {
    display: flex;
    flex-direction: column;
    gap: 24px; /* Space between projects */
    margin-top: 2rem;
  }

  .software-card {
    background: var(--tile);
    border-radius: 28px;
    padding: 40px;
    display: flex; /* Makes content side-by-side */
    gap: 40px;
    align-items: flex-start;
  }

  /* Left Side: Text Content */
  .software-content {
    flex: 1; /* Takes up remaining space */
  }

  /* Right Side: Figure/Image */
  .software-figure {
    flex: 0 0 300px; /* Fixed width of 300px for images */
    height: 180px;   /* Fixed height to keep it uniform */
    background-color: #000;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .software-figure img,
  .software-figure video {
    width: 100%;
    height: 100%;
    object-fit: cover; /* Ensures image fills the box without stretching */
  }

  /* Header & Title */
  .software-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--hairline);
    padding-bottom: 14px;
    flex-wrap: wrap;
    gap: 10px;
  }

  .software-title {
    font-size: 1.75rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.14;
    color: #ffffff;
  }

  .software-link {
    font-size: 0.85rem;
    color: #4facfe;
    text-decoration: none;
    font-weight: 500;
    border: 1px solid rgba(79, 172, 254, 0.5);
    padding: 5px 14px;
    border-radius: 980px;
    white-space: nowrap;
    transition: all 0.2s;
  }

  .software-link:hover {
    background: #4facfe;
    border-color: #4facfe;
    color: #001427;
  }

  /* The web app is the main action: filled; GitHub stays outlined */
  .software-link:not([href*="github.com"]) {
    background: #4facfe;
    border-color: #4facfe;
    color: #001427;
  }
  .software-link:not([href*="github.com"]):hover {
    background: #73bdff;
    border-color: #73bdff;
  }

  .software-description {
    font-size: 1rem;
    color: #b0b0b0;
    line-height: 1.6;
    margin-bottom: 15px;
  }
  .software-subtitle {
    color: #4facfe;
    font-size: 0.9rem;
    line-height: 1.45;
    margin: -4px 0 12px 0;
  }
  .case-list {
    margin: 0 0 16px 0;
    padding: 0;
    list-style: none;
  }
  .case-list li {
    color: #b0b0b0;
    font-size: 0.92rem;
    line-height: 1.5;
    margin-bottom: 0.45rem;
  }
  .case-list strong {
    color: #ffffff;
    margin-right: 4px;
  }

  /* Tag Styling */
  .software-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: auto; /* Pushes tags to bottom if needed */
  }

  .tag {
    font-size: 0.75rem;
    background: rgba(255, 255, 255, 0.08);
    color: #a1a1a6;
    padding: 4px 10px;
    border-radius: 980px;
  }

  /* Mobile Responsive: Stack them vertically on small screens */
  @media (max-width: 768px) {
    .software-card { flex-direction: column-reverse; padding: 28px; border-radius: 22px; gap: 24px; } /* Image on top */
    .software-figure { flex: none; width: 100%; height: 200px; }
  }
</style>

<div class="software-container">

  <p class="software-description" style="margin: 0 0 0.5rem 0; max-width: 920px;">
    Browser tools for refinement, diffuse scattering, RMC analysis, phonons, structure figures and experiment planning. Your data stays on your machine, and several tools have AI agents (<a href="/agents/" style="color: #4facfe;">how they are built</a>). See <a href="/ecosystem/" style="color: #4facfe;">how the tools connect</a>.
  </p>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">MATERIA Workbench</span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/materia-platform/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/materia-platform" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        Crystal and magnetic structure refinement and symmetry analysis in the browser (public beta).
      </p>
      <ul class="case-list">
        <li>Rietveld and single-crystal fits for the average structure; PDF and magnetic PDF for the local structure. X-ray or neutron data.</li>
        <li>Symmetry analysis: the magnetic space groups the propagation vector allows, ranked against the data, and lower-symmetry subgroups refined by their distortion modes.</li>
        <li>A tested TypeScript core (1,700+ tests), cross-checked against GSAS-II, PDFfit2 and ISODISTORT.</li>
        <li><strong>AI agent:</strong> MATERIA Copilot works the fit through the page&#39;s own controls; the same core is open to other agents over MCP.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">Rietveld</span><span class="tag">PDF</span><span class="tag">Magnetic Space Groups</span><span class="tag">Distortion Modes</span>
      </div>
    </div>
    <div class="software-figure">
      <img src="/assets/images/materia-workbench.png" alt="MATERIA Workbench — a converged two-phase Mn3Ga + MnO time-of-flight Rietveld refinement with observed/calculated/difference curves and the symmetry-allowed parameter table">
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">NeXus Viewer</span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/neutron-nexus-viewer/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/neutron-nexus-viewer" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        Quick looks at 3D neutron scattering volumes, in the browser.
      </p>
      <ul class="case-list">
        <li>Opens Mantid MDHistoWorkspace and 3D NXdata files; a 401&sup3; volume in about 2 s.</li>
        <li>Slices and line cuts in true reciprocal geometry, symmetry averaging for any Laue class, and masking.</li>
        <li>One click hands the cleaned volume to NEBULA3D.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">h5wasm</span><span class="tag">NeXus / Mantid</span><span class="tag">Symmetry Averaging</span><span class="tag">Diffuse Scattering</span>
      </div>
    </div>
    <div class="software-figure">
      <img src="/assets/images/nexus-viewer.jpg" alt="NeXus Viewer comparing a synthetic crystal at 300 K and 10 K: HK and HL slices split along the diagonal, with 6/mmm symmetry averaging applied, showing diffuse short-range-order scattering at 300 K condensing into superlattice peaks at 10 K">
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">NEBULA3D</span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/nebula3d/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/nebula3d" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        Neutron Elastic Background Utility for Local Analysis and 3D-ΔPDF.
      </p>
      <ul class="case-list">
        <li>Cleans 3D diffuse-scattering volumes (powder rings, Bragg peaks, background) and computes 3D-ΔPDF maps.</li>
        <li>One pipeline, in Python or in the browser via Pyodide, with a visual check at each step; 570+ Python and 300+ web tests.</li>
        <li><strong>AI agent:</strong> NEBULA Pilot grades each stage and tunes the pipeline within hard limits.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">Python</span><span class="tag">Pyodide</span><span class="tag">3D-ΔPDF</span><span class="tag">AI Agent</span>
      </div>
    </div>
    <div class="software-figure">
      <img src="/assets/images/nebula3d-delta-pdf.jpg" alt="NEBULA3D 3D-ΔPDF view of a synthetic rock-salt dataset: three linked orthogonal real-space cuts through the difference pair-distribution function, with window, contrast and colormap controls">
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">RMCProfile Workbench</span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/rmc-toolkits/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/rmc-toolkits" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        A no-install dashboard for RMCProfile runs, reading the run folder in place.
      </p>
      <ul class="case-list">
        <li>Fits, density maps, displacement analysis and 3D structures in one view.</li>
        <li>Live monitoring while a run writes, and figure export.</li>
        <li><strong>AI Copilot (beta):</strong> answers questions about the run by calling the Workbench&#39;s own analyses.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">RMCProfile</span><span class="tag">WebGPU</span><span class="tag">Three.js</span><span class="tag">AI Copilot</span>
      </div>
    </div>
    <div class="software-figure">
      <img src="/assets/images/rmcprofile-displacement-directions.jpg" alt="RMCProfile Workbench — the Displacement Directions view of a GaTa4Se8 RMC run: displacements for a Ta site binned in solid angle on a hex-tiled sphere, with fixed a/b/c axis views alongside and the site ellipsoids in the folded unit cell">
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">RMC Phonon Dynamics</span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/rmc-phonon-dynamics/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/rmc-phonon-dynamics" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        Phonons from RMCProfile ensembles, in the browser.
      </p>
      <ul class="case-list">
        <li>Harmonic band structures, animated modes, simulated INS and DOS from the ensemble&#39;s displacement correlations.</li>
        <li>The heavy linear algebra runs on your GPU via WebGPU; phonopy-style export.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">WebGPU</span><span class="tag">RMCProfile</span><span class="tag">Phonons</span><span class="tag">INS</span>
      </div>
    </div>
    <div class="software-figure" style="background: #000;">
      <video autoplay loop muted playsinline poster="/assets/images/phonon-concept.svg" aria-label="Animated phonon eigenvector mode extracted from an RMC ensemble, rendered in 3D">
        <source src="/assets/images/phonon-mode.webm" type="video/webm">
        <source src="/assets/images/phonon-mode.mp4" type="video/mp4">
      </video>
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">MOTIF <span style="font-weight: 400; color: #888;">(beta)</span></span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/motif/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/motif" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        Figures of crystal and magnetic structures, in the browser.
      </p>
      <ul class="case-list">
        <li>Reads CIF, magnetic CIF and RMCProfile configurations (.rmc6f).</li>
        <li>Draws coordination polyhedra, magnetic moments, distortion modes and orbital order; folds an RMC supercell onto one averaged cell.</li>
        <li>Saves the figure as editable SVG or as PNG.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">CIF / mCIF</span><span class="tag">Polyhedra</span><span class="tag">Magnetic Moments</span><span class="tag">SVG Export</span>
      </div>
    </div>
    <div class="software-figure" style="background: #fff;">
      <img src="/assets/images/motif-polyhedra.webp" alt="MOTIF drawing of LaMnO3: tilted, stretched MnO6 octahedra over 2 × 2 unit cells" loading="lazy">
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">NEXPLAN <span style="font-weight: 400; color: #888;">(work in progress)</span></span>
        <div style="display: flex; gap: 8px;">
          <a href="https://drthyang.com/nexplan/" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>
          <a href="https://github.com/drthyang/nexplan" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
      <p class="software-subtitle">
        Neutron Experiment Planner: plan diffraction measurements from a crystal structure.
      </p>
      <ul class="case-list">
        <li>Reflections and structure factors from a CIF, NOMAD and POWGEN powder patterns, TOPAZ and CORELLI plans, and MDNorm binning.</li>
        <li>Geometry from Mantid&#39;s instrument definitions; geometry and relative Bragg intensities only.</li>
        <li><strong>AI agent:</strong> 26 MCP tools, with hand-offs that write inputs for MATERIA, NEBULA3D and the NeXus Viewer.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">Experiment Planning</span><span class="tag">TOPAZ / CORELLI</span><span class="tag">NOMAD / POWGEN</span><span class="tag">MCP Agent Tools</span>
      </div>
    </div>
    <div class="software-figure" style="background: #fff;">
      <img src="/assets/images/nexplan-powder.webp" alt="NEXPLAN simulated neutron powder pattern for MgAl2O4 spinel, relative intensity against 2-theta with reflection ticks" loading="lazy">
    </div>
  </div>

  <div class="software-card">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">Athanor — Agentic AI for Materials <span style="font-weight: 400; color: #888;">(exploratory)</span></span>
        <a href="https://github.com/drthyang/agentic-ai-materials" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <p class="software-subtitle">
        An early prototype: can an LLM agent help decide which materials to try next, measurably?
      </p>
      <ul class="case-list">
        <li>A proposer and an independent critic drive deterministic tools: CHGNet relaxation, convex-hull stability and band-gap models, on local models by default.</li>
        <li>Compared with non-LLM baselines under the same cap on relaxations, not matched total compute; results are exploratory.</li>
      </ul>
      <div class="software-tags">
        <span class="tag">LLM Agents</span><span class="tag">Ollama</span><span class="tag">CHGNet</span><span class="tag">Materials Project</span>
      </div>
    </div>
  </div>


</div>

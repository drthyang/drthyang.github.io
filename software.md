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

{% comment %} The cards come from _data/tools.yml. {% endcomment %}
{% for t in site.data.tools %}{% if t.tools != false %}
  {% assign st = t.status | downcase %}
  <div class="software-card" id="{{ t.id }}">
    <div class="software-content">
      <div class="software-header">
        <span class="software-title">{{ t.name }}{% unless st contains "live" %} <span style="font-weight: 400; color: #888;">({{ st }})</span>{% endunless %}</span>
        <div style="display: flex; gap: 8px;">
          {% if t.app %}<a href="{{ t.app }}" class="software-link" target="_blank" rel="noopener noreferrer">Web App</a>{% endif %}
          {% if t.github %}<a href="{{ t.github }}" class="software-link" target="_blank" rel="noopener noreferrer">GitHub</a>{% endif %}
        </div>
      </div>
      <p class="software-subtitle">{{ t.summary }}</p>
      <ul class="case-list">
        {% for d in t.details %}<li>{{ d }}</li>
        {% endfor %}{% if t.agent %}<li><strong>AI agent:</strong> {{ t.agent }}</li>{% endif %}
      </ul>
      <div class="software-tags">
        {% for tag in t.tags %}<span class="tag">{{ tag }}</span>{% endfor %}
      </div>
    </div>
    {% if t.video_webm %}
    <div class="software-figure"{% if t.figure_bg %} style="background: {{ t.figure_bg }};"{% endif %}>
      <video autoplay loop muted playsinline poster="{{ t.poster }}" aria-label="{{ t.alt }}">
        <source src="{{ t.video_webm }}" type="video/webm">
        <source src="{{ t.video_mp4 }}" type="video/mp4">
      </video>
    </div>
    {% elsif t.image %}
    <div class="software-figure"{% if t.figure_bg %} style="background: {{ t.figure_bg }};"{% endif %}>
      <img src="{{ t.image }}" alt="{{ t.alt }}"{% unless forloop.first %} loading="lazy"{% endunless %}>
    </div>
    {% endif %}
  </div>
{% endif %}{% endfor %}

</div>

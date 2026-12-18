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

  /* Tools I build: cards read from _data/tools.yml, plus the agents card */
  .page__content .home-section-title {
    color: #fff;
    font-size: clamp(1.4rem, 2.2vw, 1.8rem);
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.15;
    margin: 0 0 1rem;
    border: 0;
    padding: 0;
  }
  .work-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }
  .work-card {
    display: flex;
    flex-direction: column;
    background: var(--tile);
    border-radius: 18px;
    overflow: hidden;
  }
  .work-fig {
    height: 170px;
    background: #0b0e13;
  }
  .work-fig img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .work-fig.contain img {
    object-fit: contain;
    padding: 10px;
  }
  .work-txt {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
    padding: 1rem 1.15rem 1.15rem;
  }
  .work-card .work-kick {
    color: #4facfe;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    margin: 0;
  }
  .work-card h3 {
    color: #f5f5f7;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.4;
    margin: 0;
  }
  .work-card .work-note {
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.5;
    margin: 0;
  }
  .work-links {
    display: flex;
    gap: 16px;
    margin-top: auto;
    padding-top: 8px;
    font-size: 0.85rem;
    font-weight: 500;
  }
  .work-links a,
  .more-links a {
    color: #4facfe;
    text-decoration: none;
  }
  .work-links a:hover,
  .more-links a:hover {
    text-decoration: underline;
  }
  .more-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 26px;
    margin: 1.6rem 0 1rem;
    font-size: 0.9rem;
    font-weight: 500;
  }
  @media (max-width: 900px) {
    .work-grid {
      grid-template-columns: 1fr;
    }
    .work-fig {
      height: 180px;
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

<h2 class="home-section-title">Tools I build</h2>
{% assign home_tools = site.data.tools | where_exp: "t", "t.home" | sort: "home" %}
<div class="work-grid">
{% for t in home_tools %}
  <article class="work-card">
    <div class="work-fig"><img src="{{ t.image }}" alt="{{ t.alt }}" loading="lazy"></div>
    <div class="work-txt">
      <p class="work-kick">{{ t.short | default: t.name }}</p>
      <h3>{{ t.line }}</h3>
      <div class="work-links">
        {% if t.app %}<a href="{{ t.app }}">Open app</a>{% endif %}
        <a href="/software/#{{ t.id }}">Details</a>
        {% if t.github %}<a href="{{ t.github }}">Code</a>{% endif %}
      </div>
    </div>
  </article>
{% endfor %}
  <article class="work-card">
    <div class="work-fig contain"><img src="/assets/images/agent-tool-architecture-compact.svg" alt="How the agents are constrained: the model can only call a fixed list of the app's own tools; there is no tool for files, the shell, the web or code execution." loading="lazy"></div>
    <div class="work-txt">
      <p class="work-kick">AI agents</p>
      <h3>Agents that act only through the app's own tools</h3>
      <p class="work-note">No tool reads files, runs a shell or browses the web. Inputs are checked, and in MATERIA and NEBULA3D changes can wait for approval and be undone.</p>
      <div class="work-links"><a href="/agents/">How they are built</a></div>
    </div>
  </article>
</div>

<nav class="more-links" aria-label="More">
  <a href="/ecosystem/">How the tools connect &rarr;</a>
  <a href="/software/">All tools &rarr;</a>
  <a href="/research/">Research &rarr;</a>
  <a href="/publications/">All publications &rarr;</a>
</nav>

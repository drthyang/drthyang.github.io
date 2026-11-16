---
layout: archive
title: "Publications"
author_profile: true
classes: wide
description: "Publications by Tsung-Han Yang on kagome magnets, Weyl topology, local symmetry breaking and correlated disorder, including first-author papers in Nature Communications and JACS."
---

{% comment %} 
  Strict sorting: sort by full date, then reverse it (newest first).
{% endcomment %}
{% assign pubs = site.data.publications | sort: 'date' | reverse %}

<style>
  .pub-list { 
    max-width: 1000px; 
    margin: 2rem auto; 
    color: #e0e0e0;
  }

  .pub-section {
    font-size: 1.25rem;
    font-weight: 700;
    color: #ffffff;
    margin: 2.5rem 0 1.5rem;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #4facfe;
  }
  .pub-section:first-of-type { margin-top: 0; }

  .pub-row { 
    margin-bottom: 1.5rem; /* Increased spacing for better scannability */
    display: flex; 
    gap: 30px; 
    border-bottom: 1px solid #333; 
    padding-bottom: 1.2rem;
  }
  
  .pub-year { 
    font-weight: 700; 
    color: #4facfe; /* Changed to accent color to anchor the timeline */
    font-size: 0.9rem; 
    min-width: 60px; 
    font-family: "Inter", -apple-system, sans-serif;
  }

  /* ... rest of your existing CSS ... */
  .pub-title { font-size: 1.05rem; font-weight: 700; color: #ffffff; margin-bottom: 6px; display: block; line-height: 1.3; }
  .pub-authors { font-size: 0.9rem; color: #b0b0b0; line-height: 1.3; margin-bottom: 6px; }
  .pub-venue { font-size: 0.9rem; font-style: italic; color: #999; }
  .me-bold { font-weight: 800; color: #ffffff; text-decoration: underline; text-decoration-color: #4facfe; text-underline-offset: 3px;}
  .link-bar { margin-top: 10px; font-size: 0.8rem; display: flex; gap: 15px; }
  .link-bar a { color: #4facfe; text-decoration: none; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  sub { font-size: 70%; line-height: 0; position: relative; vertical-align: baseline; bottom: -0.2em; color: #ffffff; }
</style>

{% comment %}
  Two sections: papers where T.-H. Yang is the first author, then the rest.
  The split is read from the author string, so a new entry needs no extra field.
{% endcomment %}
<div class="pub-list">
{% assign sections = "First-author papers|Collaborative papers" | split: "|" %}
{% for section in sections %}
  <h2 class="pub-section">{{ section }}</h2>
  {% for p in pubs %}
    {% assign lead = p.authors | slice: 0, 10 %}
    {% assign lead_full = p.authors | slice: 0, 14 %}
    {% assign is_first = false %}
    {% if lead == "T.-H. Yang" or lead_full == "Tsung-Han Yang" %}{% assign is_first = true %}{% endif %}
    {% if forloop.parentloop.first == is_first %}
    <div class="pub-row">
      <div class="pub-year">{{ p.year }}</div>
      <div class="pub-content">
        <span class="pub-title">{{ p.title }}</span>
        <div class="pub-authors">
          {{ p.authors | replace: "T.-H. Yang", "<span class='me-bold'>T.-H. Yang</span>" | replace: "Tsung-Han Yang", "<span class='me-bold'>Tsung-Han Yang</span>" }}
        </div>
        <div class="pub-venue">{{ p.venue }}</div>
        <div class="link-bar">
          {% if p.links.doi != "" %}<a href="https://doi.org/{{ p.links.doi }}" target="_blank">DOI</a>{% endif %}
          {% if p.links.arxiv != "" %}<a href="https://arxiv.org/abs/{{ p.links.arxiv }}" target="_blank">ARXIV</a>{% endif %}
          {% if p.links.pdf != "" %}<a href="{{ p.links.pdf }}" target="_blank">PDF</a>{% endif %}
        </div>
      </div>
    </div>
    {% endif %}
  {% endfor %}
{% endfor %}
</div>

---
layout: academic
permalink: /publications/
title: Publications
description: Browse Haiyu Wang’s papers and preprints on efficient AI and immersive computing. Filter by research area or publication type.
nav: true
nav_order: 1
---

<div class="section-heading">
  <h1>Publications</h1>
  {% if site.data.socials.scholar_userid %}
    <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar {% include icon.liquid name="external" %}</a>
  {% endif %}
</div>

{% include bib_search.liquid %}

<div class="publications archive">
  {% bibliography --template paper %}
</div>

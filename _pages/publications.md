---
layout: academic
permalink: /publications/
title: Publications
description: Papers and preprints by Haiyu Wang on AI systems, computer architecture, and immersive computing. Search by title, author, venue, or year.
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
